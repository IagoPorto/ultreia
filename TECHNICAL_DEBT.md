# Technical Debt

Inventory as of 2026-12-06. Baseline: `npm run check` is clean (0 errors/warnings) and `npm run test` passes 14/14. Ordered roughly by priority within each section.

## High

1. **Vulnerable, outdated dependencies.** `npm audit` reports 13 vulnerabilities (1 critical, 9 high, 3 moderate). The critical one is in `astro <=7.4.6` (installed 7.1.6; latest 7.4.14). Others: `vite`, `zod`, `sharp`, `devalue`, `nanoid`, `smol-toml`, `@vitest/mocker`. The site is static, so most of this only affects the build machine, but the Astro upgrade is a minor bump and should just happen. `npm audit fix` covers all of them.
2. **No CI and no automated dependency updates.** Commit `42154ab` removed GitHub Actions and Renovate. Nothing runs `check`/`test`/`build` on PRs now, and Netlify only runs `build`, so type errors that don't break the build, i18n key-parity failures (only caught by `astro check`) and failing tests can all reach `main`. Item 1 is what happens with nobody watching dependencies.
3. **Unoptimized images (~13 MB in `public/media/`).** Several JPEGs are 1.5–3.2 MB (`imagen-fondo-pulsera-rectangular.jpg` 3.2 MB, `pulsera_camino.jpg` 2.5 MB, …). Every `<img>` uses a raw `/media/...` path, so nothing gets resized, re-encoded (WebP/AVIF), or a `srcset`. Moving to `astro:assets` (`<Image>`/`<Picture>`) with images under `src/assets/` would fix this. Hardcoded `width`/`height` attributes also don't match the real files.
4. **Placeholder Open Graph image.** `public/og-image.svg` is a placeholder (see the note in `src/config.ts`). Most social platforms don't render SVG OG images at all, so link previews are currently blank. It needs a real 1200×630 JPEG/PNG before launch.

## Medium

5. **Duplicated per-locale page files.** Every route exists 4 times (`src/pages/{,es/,gl/,fr/}…`): 16 near-identical files, with `getStaticPaths()` copied 4 times for products. A new page means 4 files that can drift. A single `src/pages/[...locale]/…` dynamic route (or Astro's i18n routing helpers) would collapse them.
6. **Repeated locale resolution boilerplate.** `isLocale(Astro.currentLocale) ? Astro.currentLocale : 'en'` is copied into ~13 components/layouts. It should be a helper in `src/i18n/index.ts` (e.g. `currentLocale(Astro)`).
7. **`isLocale` hardcodes the locale list.** `src/i18n/index.ts` compares against string literals instead of the `locales` array. The locale list also lives separately in `astro.config.mjs` (twice: `i18n` and the sitemap `i18n`). Adding a locale means editing 4+ places.
8. **Duplicated enums in tests.** `src/data/__tests__/products.test.ts` keeps its own copies of the category/material/badge lists instead of deriving them from `products.ts`. They can drift silently. Export `as const` arrays from `products.ts` and derive both the types and the tests from them.
9. **`variants` integrity is untested.** Nothing checks that slugs in `variants` exist, aren't self-referential, or aren't claimed by two parents. A typo would silently hide a product from collections (`Collections.astro` filters on that set) or produce a broken chip.
10. **No lint/format tooling: adopt oxlint + oxfmt.** There's no linter, formatter or `.editorconfig`. Style is held together by convention only. Plan:
    - **oxlint** for linting. It's very fast and ESLint-compatible, and it lints the frontmatter and `<script>` blocks of `.astro` files. It does not lint the template markup itself, so a11y-in-template rules (e.g. `eslint-plugin-astro`/`jsx-a11y`) aren't covered. If those matter later, add ESLint for `.astro` only, alongside oxlint.
    - **oxfmt** for formatting. Check its `.astro` support before committing to it: most of this codebase is `.astro` files. If it can't format them, use Prettier + `prettier-plugin-astro` for `.astro` (oxfmt for the rest, or Prettier everywhere).
    - Add `lint` / `format` / `format:check` scripts, and run them in CI once CI exists again (item 2).
11. **Migrate npm → pnpm.** Benefits: stricter dependency resolution (no phantom deps), faster installs, less disk. It's also a chance to drop the root stub `package.json`. Low urgency: there's one small app, so the gains are modest. Steps:
    - `pnpm import` from `ultreia-astro/package-lock.json`, then delete the lockfile.
    - Pin a `packageManager` field.
    - Change `netlify.toml` to `pnpm install --frozen-lockfile && pnpm run build`.
    - Update `README.md`, `AGENTS.md` and `CLAUDE.md` commands.

    Do it before item 1's dependency upgrade, or alongside it, so the lockfile only churns once.

## Low / cleanup

12. **Legacy code still in the repo.** `ultreia-web/` (legacy React app, 62 tracked files) and the root `package.json` (stub with `i18next`/`react-i18next` deps and a failing `test` script) are dead weight and confuse tooling and agents. Delete them, or move them to an archive branch.
13. **Unused assets.** `public/media/alianza-camino.jpg`, `product.svg`, `ring.svg`, `way.svg` aren't referenced anywhere in `src/`.
14. **Non-ASCII asset filename.** `alianza-camino-parte-de-atrás.jpg` relies on URL-encoding of `á`. It works, but it's fragile across tooling, CDNs and shells. Rename it to ASCII.
15. **Stale agent docs.** `AGENTS.md` still describes `.github/workflows/main.yml` (Node 24) and Renovate, and `.opencode/agent/cicd.md` tells the agent to extend that workflow. Both are gone since `42154ab`. The README also still says "GitHub Actions CI/CD".
16. **`DESIGN_SYSTEM.md` references the legacy app.** It describes superseding styling in `ultreia-web/src` and preserving the `@assets` alias / `basename` routing, which don't apply to the Astro app.
17. **Thin test coverage.** There are 3 test files covering data, i18n and one script. The client scripts (`headerMenu`, `carousel`, `languageSelector`, `reveal`) and SEO output (canonical/hreflang/JSON-LD in `Layout.astro`, sitemap `serialize`) aren't tested. The sitemap's x-default logic in particular has a subtle no-mutation requirement noted in a comment.
18. **Large components.** `ProductDetail.astro` (429 lines) and `Header.astro` (362) mix markup, styles and script. They're candidates for splitting once they grow further.
19. **Minor dependency drift.** Besides the security-relevant updates in item 1: `typescript` 7 and `vitest` 5 majors are available.
