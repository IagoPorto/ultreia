# Ultreia

Website for **Ultreia**, a luxury family-owned jewelry brand inspired by the Camino de Santiago in Galicia, Spain.

## Tech Stack

- **[Astro 7](https://astro.build)** + TypeScript
- i18n with four locales: `en`, `es`, `gl`, `fr`
- pnpm, oxlint, oxfmt + Prettier (`.astro`), vitest
- GitHub Actions CI (lint, format, type check, tests, build on every PR)

## Getting Started

**Requirements:** Node >= 22.12.0, pnpm (version pinned in `package.json` → `packageManager`; `corepack enable` picks it up)

```sh
git clone git@github.com:IagoPorto/ultreia.git
cd ultreia/ultreia-astro
pnpm install
pnpm dev
```

## Project Structure

All application code lives in `ultreia-astro/`:

```
ultreia-astro/
├── src/
│   ├── components/   # .astro components
│   ├── data/         # product data, etc.
│   ├── i18n/         # locale dictionaries (en/es/gl/fr)
│   ├── layouts/      # page layouts
│   ├── assets/       # photography (optimized at build via astro:assets)
│   ├── pages/        # routes: [...locale]/ serves every locale from one file
│   ├── scripts/      # client-side JS
│   ├── seo/          # canonical/hreflang and sitemap helpers
│   └── styles/       # design tokens
├── public/           # favicons, OG image, footprint SVGs
└── astro.config.mjs
```

## Scripts

All commands run from `ultreia-astro/`:

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server |
| `pnpm build` | Production build |
| `pnpm preview` | Preview production build |
| `pnpm check` | Astro type/compatibility check |
| `pnpm test` | Run tests (vitest) |
| `pnpm lint` | Lint (oxlint) |
| `pnpm format` | Format (oxfmt + Prettier for `.astro`) |
| `pnpm format:check` | Check formatting |

## Locales

The site supports four languages — `en`, `es`, `gl` (Galician), and `fr` — managed via dictionary files in `src/i18n/`. Load translations with `getDictionary(locale)`. Adding or changing a key requires updating all four files (fallback is `en`).

Galician is a priority: the brand is Galician, rooted in Santiago de Compostela.
