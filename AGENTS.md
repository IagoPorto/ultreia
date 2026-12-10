# AGENTS.md

## Layout

- The app is in `ultreia-astro/` (Astro 7 + TypeScript, static). There is no root `package.json`.
- **Package manager is pnpm (pinned via `packageManager`). Run all commands from `ultreia-astro/`.**

## Commands (run in `ultreia-astro/`)

- `pnpm dev` — Astro dev server
- `pnpm build` — production build
- `pnpm preview` — preview production build
- `pnpm check` — Astro type/compatibility check
- `pnpm test` — vitest
- `pnpm lint` — oxlint (warnings fail)
- `pnpm format` / `pnpm format:check` — oxfmt for TS/CSS/JSON, Prettier (`prettier-plugin-astro`) for `.astro`

## Gotchas

- Node >= 22.12.0 required. CI (`.github/workflows/ci.yml`, Node 24) runs `lint`, `format:check`, `check`, `test` and `build` on every PR to `main`. `.github/workflows/deploy.yml` publishes to GitHub Pages (`https://iagoporto.github.io/ultreia/`) on every push to `main`. The site lives under a base path (`BASE_PATH` in `src/config.ts`): build internal links with `localizedPath()`/`withBase()` (`src/base.ts`), never a bare `"/..."`.
- PRs use `.github/pull_request_template.md`: fill in the technical-debt section (and update `TECHNICAL_DEBT.md`) and the browser/device checklist.

## Conventions

- i18n: locale files in `src/i18n/` (en/es/gl/fr). Use `getDictionary(locale)` to load translations. Adding/changing a key requires updating all 4 locale files (fallback is `en`).
- Product photos live next to each product's `index.json` (`productPhoto()`); site photography lives in `src/assets/media/` (`media(file)`). Both are rendered with `<Image>`. Give every `<Image>` explicit `width`/`height` in its box's ratio, and pair a CSS `aspect-ratio` with `height: auto`. `public/` is only for favicons/OG image. Repo-root `photos/` is gitignored raw material (not used by the app).
- Components are `.astro` files in `src/components/`.
- Import with the `@/*` alias (`@/i18n`, `@/components/Header.astro`); only same-folder imports stay relative.
- Fonts are configured in `astro.config.mjs` (`fonts`, Astro Fonts API) and rendered by `<Font>` in `Layout.astro`. Do not import fontsource CSS directly.
- Run Lighthouse on `pnpm build && pnpm preview`, not on `pnpm dev`, and check the mobile (phone) report.
- Pages live in `src/pages/[...locale]/` (one dynamic file per route, `getStaticPaths()` via `localeParams()`). Locales are defined once in `src/config.ts`; components use `resolveLocale(Astro.currentLocale)`.
- Products are `src/content/products/<slug>/index.json` (all four languages in one file, validated by `src/data/products.ts`). Adding a piece = a new folder with `index.json` and its photos; no dictionary keys needed.
- No online shop: pieces are requested through the contact form (made to order) or bought in stores along the Camino de Santiago. Copy must never promise online ordering.
- Design tokens in `src/styles/`.
- PRs merge from `feature/*` branches into `main`.
