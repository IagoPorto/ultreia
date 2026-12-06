# Technical Debt

Inventory as of 2026-12-06 (legacy `ultreia-web/`, the root stub `package.json`, unused assets and the unused `localeLabel` helper have since been removed; the project moved to pnpm with oxlint + oxfmt/Prettier, and dependencies were updated to clear all audit advisories). Baseline: `pnpm check` is clean (0 errors/warnings) and `pnpm test` passes 14/14. Ordered roughly by priority within each section.

## High

1. **No CI, deploy config or automated dependency updates.** Commit `42154ab` removed GitHub Actions and Renovate, and `netlify.toml` was removed later. Nothing runs `check`/`lint`/`format:check`/`test`/`build` on PRs, and there's no checked-in deploy target, so type errors that don't break the build, i18n key-parity failures (only caught by `astro check`) and failing tests can all reach `main`. Without Renovate, security updates rely on someone running `pnpm audit` by hand (the last one, on 2026-12-06, cleared 42 advisories including a critical Astro one).
2. **Unoptimized images (~13 MB in `public/media/`).** Several JPEGs are 1.5–3.2 MB (`imagen-fondo-pulsera-rectangular.jpg` 3.2 MB, `pulsera_camino.jpg` 2.5 MB, …). Every `<img>` uses a raw `/media/...` path, so nothing gets resized, re-encoded (WebP/AVIF), or a `srcset`. Moving to `astro:assets` (`<Image>`/`<Picture>`) with images under `src/assets/` would fix this. Hardcoded `width`/`height` attributes also don't match the real files.
3. **Placeholder Open Graph image.** `public/og-image.svg` is a placeholder (see the note in `src/config.ts`). Most social platforms don't render SVG OG images at all, so link previews are currently blank. It needs a real 1200×630 JPEG/PNG before launch.

## Medium

4. **Duplicated per-locale page files.** Every route exists 4 times (`src/pages/{,es/,gl/,fr/}…`): 16 near-identical files, with `getStaticPaths()` copied 4 times for products. A new page means 4 files that can drift. A single `src/pages/[...locale]/…` dynamic route (or Astro's i18n routing helpers) would collapse them.
5. **Repeated locale resolution boilerplate.** `isLocale(Astro.currentLocale) ? Astro.currentLocale : 'en'` is copied into ~13 components/layouts. It should be a helper in `src/i18n/index.ts` (e.g. `currentLocale(Astro)`).
6. **`isLocale` hardcodes the locale list.** `src/i18n/index.ts` compares against string literals instead of the `locales` array. The locale list also lives separately in `astro.config.mjs` (twice: `i18n` and the sitemap `i18n`). Adding a locale means editing 4+ places.
7. **Duplicated enums in tests.** `src/data/__tests__/products.test.ts` keeps its own copies of the category/material/badge lists instead of deriving them from `products.ts`. They can drift silently. Export `as const` arrays from `products.ts` and derive both the types and the tests from them.
8. **`variants` integrity is untested.** Nothing checks that slugs in `variants` exist, aren't self-referential, or aren't claimed by two parents. A typo would silently hide a product from collections (`Collections.astro` filters on that set) or produce a broken chip.

## Low / cleanup

9. **Non-ASCII asset filename.** `alianza-camino-parte-de-atrás.jpg` relies on URL-encoding of `á`. It works, but it's fragile across tooling, CDNs and shells. Rename it to ASCII.
10. **Thin test coverage.** There are 3 test files covering data, i18n and one script. The client scripts (`headerMenu`, `carousel`, `languageSelector`, `reveal`) and SEO output (canonical/hreflang/JSON-LD in `Layout.astro`, sitemap `serialize`) aren't tested. The sitemap's x-default logic in particular has a subtle no-mutation requirement noted in a comment.
11. **Large components.** `ProductDetail.astro` (429 lines) and `Header.astro` (362) mix markup, styles and script. They're candidates for splitting once they grow further.
12. **Major-version drift.** Everything is on the latest minor, and `pnpm audit` is clean. `typescript` 7 and `vitest` 5 majors are available but not adopted.
