# Ultreia

Website for **Ultreia**, a luxury family-owned jewelry brand inspired by the Camino de Santiago in Galicia, Spain.

## Tech Stack

- **[Astro 7](https://astro.build)** + TypeScript
- i18n with four locales: `en`, `es`, `gl`, `fr`
- GitHub Actions CI/CD

## Getting Started

**Requirements:** Node >= 22.12.0

```sh
git clone git@github.com:IagoPorto/ultreia.git
cd ultreia/ultreia-astro
npm install
npm run dev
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
│   ├── pages/        # routes, with locale subdirs (es/, gl/, fr/)
│   ├── scripts/      # client-side JS
│   └── styles/       # design tokens
├── public/           # static assets
└── astro.config.mjs
```

> `ultreia-web/` is a legacy React app — no longer active.

## Scripts

All commands run from `ultreia-astro/`:

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run check` | Astro type/compatibility check |
| `npm run test` | Run tests (vitest) |

## Locales

The site supports four languages — `en`, `es`, `gl` (Galician), and `fr` — managed via dictionary files in `src/i18n/`. Load translations with `getDictionary(locale)`. Adding or changing a key requires updating all four files (fallback is `en`).

Galician is a priority: the brand is Galician, rooted in Santiago de Compostela.
