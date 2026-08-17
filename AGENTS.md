# AGENTS.md

## Layout

- The real app is in `ultreia-astro/` (Astro 7 + TypeScript SPA). The root `package.json` is a legacy stub — ignore it. `ultreia-web/` is a legacy React app (no longer active).
- **Run all npm commands from `ultreia-astro/`.**

## Commands (run in `ultreia-astro/`)

- `npm run dev` — Astro dev server
- `npm run build` — production build
- `npm run preview` — preview production build
- `npm run check` — Astro type/compatibility check
- `npm run test` — vitest

## Gotchas

- CI (`.github/workflows/main.yml`) runs on Node 24. Local dev Node is 22 (>= 22.12.0 required).

## Conventions

- i18n: locale files in `src/i18n/` (en/es/gl/fr). Use `getDictionary(locale)` to load translations. Adding/changing a key requires updating all 4 locale files (fallback is `en`).
- Static assets live in `public/media/`. Repo-root `photos/` is gitignored raw material (not used by the app).
- Components are `.astro` files in `src/components/`.
- Pages live in `src/pages/` with locale subfolders (`es/`, `gl/`, `fr/`).
- Product data in `src/data/products.ts`.
- Design tokens in `src/styles/`.
- PRs merge from `feature/*` branches into `main`; Renovate opens dependency-update PRs.
