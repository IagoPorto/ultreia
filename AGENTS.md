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

- Node >= 22.12.0 required. CI (`.github/workflows/ci.yml`, Node 24) runs `lint`, `format:check`, `check`, `test` and `build` on every PR to `main`. There is no deploy config.
- PRs use `.github/pull_request_template.md`: fill in the technical-debt section (and update `TECHNICAL_DEBT.md`) and the browser/device checklist.

## Conventions

- i18n: locale files in `src/i18n/` (en/es/gl/fr). Use `getDictionary(locale)` to load translations. Adding/changing a key requires updating all 4 locale files (fallback is `en`).
- Static assets live in `public/media/`. Repo-root `photos/` is gitignored raw material (not used by the app).
- Components are `.astro` files in `src/components/`.
- Pages live in `src/pages/` with locale subfolders (`es/`, `gl/`, `fr/`).
- Product data in `src/data/products.ts`.
- Design tokens in `src/styles/`.
- PRs merge from `feature/*` branches into `main`.
