# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Ultreia is a static showcase site for a family-owned Galician jewelry brand (Camino de Santiago theme). No commerce, no backend.

## Layout

- The app is `ultreia-astro/` (Astro 7 + TypeScript, fully static). There is no root `package.json`; all commands run inside `ultreia-astro/`. Package manager is **pnpm** (pinned via `packageManager`; `esbuild` is the only dependency allowed to run build scripts, see `pnpm.onlyBuiltDependencies`).
- Repo-root `photos/` is gitignored raw material, not used by the app. Served assets live in `ultreia-astro/public/media/`.
- CI: `.github/workflows/ci.yml` runs `lint`, `format:check`, `check`, `test` and `build` as parallel jobs (Node 24, pnpm from `packageManager`) on PRs and pushes to `main`. There is no deploy job or deploy config yet, and no Renovate. `pnpm build` outputs a static site to `ultreia-astro/dist/`.
- PR template (`.github/pull_request_template.md`) asks for screenshots, technical debt added/resolved (keep `TECHNICAL_DEBT.md` in sync), and a Chrome/Firefox/Safari × desktop/mobile checklist.

## Commands (run from `ultreia-astro/`)

- `pnpm dev` — dev server
- `pnpm build` / `pnpm preview` — production build / preview
- `pnpm check` — `astro check` (type check; also enforces i18n key parity, see below)
- `pnpm test` — vitest (tests are `src/**/__tests__/*.test.ts`, node environment)
- Single test file: `pnpm vitest run src/i18n/__tests__/i18n.test.ts`; single test by name: `pnpm vitest run -t "<name>"`
- `pnpm lint` (`lint:fix`) — oxlint, config in `.oxlintrc.json`; warnings fail. It lints `.astro` frontmatter/`<script>` blocks, not template markup.
- `pnpm format` / `format:check` — split formatter: oxfmt (`.oxfmtrc.json`) handles TS/CSS/JSON but skips `.astro`, so Prettier + `prettier-plugin-astro` (`.prettierrc.json`) handles `src/**/*.astro`. Keep `printWidth`/`singleQuote` identical in both configs.

Node >= 22.12.0.

## Architecture

**Routing & locales.** Four locales (`en`, `es`, `gl`, `fr`), `en` at the root with no prefix (`prefixDefaultLocale: false`). Each locale has its own thin page files under `src/pages/` (`index.astro`, `collections.astro`, `404.astro`, `products/[slug].astro`, and `es/`, `gl/`, `fr/` copies). Those pages contain no logic — they just render a shared component (`Home`, `Collections`, `NotFound`, `ProductDetail`). Components work out the locale themselves via `Astro.currentLocale` (pattern: `isLocale(Astro.currentLocale) ? Astro.currentLocale : 'en'`). So a new page needs one file per locale, and each `products/[slug].astro` copy has its own `getStaticPaths()` over `products`.

**i18n** (`src/i18n/index.ts`). Dictionaries are `src/i18n/<locale>/translation.json`. `Dictionary` is typed from `en`; the typed assignments of `es`/`gl`/`fr` act as the parity check, so `pnpm check` fails on any missing or extra key. Adding or changing a key means updating all 4 files. Use `getDictionary(locale)` for strings and `localizedPath(locale, path)` for internal links. No user-facing string is hardcoded. Galician is a priority locale (the brand is Galician).

**Product data** (`src/data/products.ts`). This is a static, locale-neutral array. Display names come from the dictionaries via `nameKey` → `product.<nameKey>.name`, so a new product needs a `ProductNameKey` union entry plus a key in all 4 locale files. `variants` lists sibling slugs (e.g. bracelet colorways): those slugs are hidden from collection grids and shown as chips by `VariantSelector` on the product page. Helpers: `getProduct`, `featuredProducts`, `formatPrice(locale, price)`.

**Site URL / SEO.** `src/config.ts` `SITE_URL` is the single source of the domain. Canonical, hreflang, OG images, sitemap and JSON-LD (in `src/layouts/Layout.astro`) all derive from it, so never hardcode the domain. `astro.config.mjs` sets up the sitemap with per-locale alternates plus an `x-default` → en, and leaves out 404 pages.

**Client JS.** Small vanilla TS modules in `src/scripts/` (header menu, carousel, language selector, reveal, footprints, mouse follower), imported from `<script>` tags in components/layout. Prefetch is enabled globally.

**Styling.** Plain CSS: design tokens in `src/styles/tokens.css`, global styles in `base.css`. `DESIGN_SYSTEM.md` (repo root) is the authoritative brand/design spec. Token `color.silver.300` maps to CSS var `--color-silver-300`. Never invent token names or use ad-hoc hex values. WCAG 2.2 AA is the contrast floor. Consult it (palette §2, components §6, page archetypes §7, motion §8, a11y §9) before UI work.

## Conventions

- Branches: `feature/*` → PR into `main`.
- `.agents/skills/` holds project skills (accessibility, frontend-design, seo) worth reading for related work.
