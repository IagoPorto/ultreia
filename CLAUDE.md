# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Ultreia is a static showcase site for a family-owned Galician jewelry brand (Camino de Santiago theme). No commerce, no backend.

## Layout

- The app is `ultreia-astro/` (Astro 7 + TypeScript, fully static). There is no root `package.json`; all commands run inside `ultreia-astro/`. Package manager is **pnpm** (pinned via `packageManager`; `esbuild` is the only dependency allowed to run build scripts, see `pnpm.onlyBuiltDependencies`).
- Repo-root `photos/` is gitignored raw material, not used by the app. Product photos live in each product's folder under `ultreia-astro/src/content/products/`, site photography in `ultreia-astro/src/assets/media/` (both optimized at build); `public/` only holds the icons (`favicon.svg` is the source; `pnpm icons` regenerates `favicon.ico`, `apple-touch-icon.png` and the `icon-*.png` from it with `scripts/icons.mjs`) and the footprint SVGs.
- CI: `.github/workflows/ci.yml` runs `lint`, `format:check`, `check`, `test` and `build` as parallel jobs (Node 24, pnpm from `packageManager`) on PRs and pushes to `main`. `.github/workflows/deploy.yml` builds (after `test`) and publishes `ultreia-astro/dist/` to GitHub Pages on every push to `main` (and by hand via `workflow_dispatch`); it needs Actions enabled and Pages set to "GitHub Actions" as its source. No Renovate. `pnpm build` outputs a static site to `ultreia-astro/dist/`.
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

Imports use the `@/*` → `src/*` alias (`tsconfig.json` `paths`, mirrored in `vitest.config.ts`). Only same-folder imports stay relative (`./Foo.astro`).

## Architecture

**Routing & locales.** Locales are defined once in `src/config.ts` (`locales`, `defaultLocale`) and fed to `astro.config.mjs` and `src/i18n`. `en` renders at the root with no prefix. Each route is a single dynamic file under `src/pages/[...locale]/` (`index`, `collections`, `about-us`, `contact`, `404`, `products/[slug]`) whose `getStaticPaths()` uses `localeParams()` (`locale: undefined` = root). The root `src/pages/404.astro` stays separate because Astro emits it as the special top-level `404.html`. Pages only render a shared component (`Home`, `Collections`, `About`, `Contact`, `NotFound`, `ProductDetail`). Components get their locale with `resolveLocale(Astro.currentLocale)`.

**i18n** (`src/i18n/index.ts`). Dictionaries are `src/i18n/<locale>/translation.json`. `Dictionary` is typed from `en`; the typed assignments of `es`/`gl`/`fr` act as the parity check, so `pnpm check` fails on any missing or extra key. Adding or changing a key means updating all 4 files. Use `getDictionary(locale)` for strings and `localizedPath(locale, path)` for internal links. No user-facing string is hardcoded. Galician is a priority locale (the brand is Galician).

**Product data.** One folder per piece in `src/content/products/<slug>/`: `index.json` plus that piece's photos; the folder name is the slug. The JSON holds every language in one file: `en` carries the shared data (`order`, `hidden`, `category`, `price`, `materials`, `image`, `badge`, `variants`, `colorway`...) and the English text (`name`, `heroAccent`, `story`, `photoAlt`, `specs`, `docTitle`, `metaDescription`, `gallery`); `es`/`gl`/`fr` hold only text and fall back to English field by field. `src/data/products.ts` loads the files with `import.meta.glob`, validates them with Zod (`parseProduct`; a bad edit fails the build and the tests) and exposes `allProducts` (raw, in `order`), `products` (without `hidden: true` pieces; what pages, `getProduct`, grids, sitemap, JSON-LD and `llms.txt` use), `collectionProducts`, `featuredProducts` (first three), `productText(product, locale)`, `productPhoto(product, file)`, `productGallery(product, locale)` and `formatPrice`. `categories`/`materials`/`badges`/`colorways` are `as const` arrays the schema and tests derive from; their labels stay in the dictionaries. `variants` on a canonical product lists sibling slugs (e.g. bracelet colorways): those are hidden from collection grids and shown as chips by `VariantSelector`; every member of a group needs a `colorway` (label at `product.variants.<colorway>`). Tests enforce variant integrity.

**Images.** Product photos are file names in the product's folder, resolved with `productPhoto()`; site photos (carousel, workshop, About) are file names in `src/assets/media/`, resolved with `media(file)` (`src/assets/media.ts`). Both fail the build on a typo. All are rendered with `<Image>` from `astro:assets` (WebP `srcset`). Every `<Image>` passes explicit `width`/`height` in the same ratio as its CSS box (they reserve space and pick the generated sizes). The CSS owns the shape: `width: 100%` plus either `height: auto` with an `aspect-ratio`, or `height: 100%` inside a sized box (carousel, cards). An `aspect-ratio` without `height: auto` is ignored, because the HTML `height` attribute wins.

**Site URL / base path / SEO.** `src/config.ts` `SITE_URL` (origin only) and `BASE_PATH` are the single source of the address: today GitHub Pages at `https://iagoporto.github.io/ultreia/`, so `BASE_PATH = '/ultreia'` (Astro `base`). Every internal link goes through `localizedPath()` (adds the base) or `withBase()`, and absolute URLs through `siteUrl()` (`src/base.ts`); never write a root-relative `href="/..."` or hardcode the domain. CSS `url(/...)` to `public/` files is rebased by Vite. Canonical, hreflang, OG images, sitemap, robots, llms.txt and JSON-LD all derive from them. Moving to a real domain = set `SITE_URL`, set `BASE_PATH` to `''`, add `public/CNAME`. URL logic (canonical/hreflang/x-default) is in `src/seo/urls.ts` and the sitemap hooks (`addXDefault`, `isIndexable`) in `src/seo/sitemap.ts`, both pure and unit-tested. `Layout.astro` builds the JSON-LD (JewelryStore, WebSite, Product + BreadcrumbList on product pages, ItemList on collections), using 1200px JPEG renditions via `getImage()`. **Social card:** `og:image`/`twitter:image` are 1200×630 JPEG crops (`getImage`, `fit: 'cover'`) of the piece's photo on product pages and of the flagship ring elsewhere, with the photo's own alt text; product pages are `og:type=product` with `product:price:*`. `site.webmanifest` is an endpoint (so its paths follow the base). For AI agents, `/llms.txt` and `/llms-full.txt` (`src/seo/llms.ts`, every page links the first with `rel=alternate type=text/markdown`) are generated from the product data and tell them how ordering works; `llms-full.txt` adds each piece's story and specs.

**Contact / ordering.** There is no online shop or checkout: pieces are made to order through the site, and they are also sold in several physical stores along the Camino de Santiago (not yet listed on the site, see `TECHNICAL_DEBT.md`). Product CTAs link to `/contact?piece=<slug>`, and `scripts/contactForm.ts` pre-fills the request from that query. Because the site is static, "sending" composes a `mailto:` to `CONTACT_EMAIL` (`src/config.ts`) in the visitor's mail app; without JS the form still works as a plain `mailto:` form. WhatsApp links (`src/contact/whatsapp.ts`) appear on the product CTA and the Contact card only when `WHATSAPP_NUMBER` in `src/config.ts` is set. Copy must never promise online ordering.

**Alt text.** Photos used outside a single product (workshop shots, carousel, galleries) take their alt text from the `media.*` dictionary group. Product photos take theirs from the product file (`photoAlt`, and `alt` on each `gallery` item). Alt text must describe what is actually in the photo: check the image, don't infer it from the filename.

**Components.** Big pages are composed of section components: `ProductDetail` = `ProductHero`/`ProductDetails`/`ProductStory`/`ProductGallery`/`ProductCta`; `Header` renders `MenuOverlay` (global styles, toggled by `scripts/headerMenu.ts`) and `Wordmark`. The `.wordmark` class is also the hook for the footprints easter egg in `mouseFollower.ts`.

**Client JS.** Small vanilla TS modules in `src/scripts/` (header menu, carousel, language selector, reveal, footprints, mouse follower), imported from `<script>` tags in components/layout. They're tested with Vitest under `// @vitest-environment happy-dom`. Prefetch is enabled globally.

**Styling.** Plain CSS: design tokens in `src/styles/tokens.css`, global styles in `base.css`. `DESIGN_SYSTEM.md` (repo root) is the authoritative brand/design spec. Token `color.silver.300` maps to CSS var `--color-silver-300`. Never invent token names or use ad-hoc hex values. WCAG 2.2 AA is the contrast floor. Consult it (palette §2, components §6, page archetypes §7, motion §8, a11y §9) before UI work. Fonts (Fraunces, Public Sans) go through Astro's Fonts API (`fonts` in `astro.config.mjs`, local provider reading the fontsource package files, latin + latin-ext faces split by `unicode-range`). `<Font>` in `Layout.astro` emits the `@font-face` rules and metric-matched fallbacks, and the tokens `--font-display`/`--font-body` point at `--font-fraunces`/`--font-public-sans`. Fonts are not preloaded on purpose: every page's LCP is a photo.

**Performance.** Check Lighthouse against `pnpm build && pnpm preview`, never `pnpm dev` (the dev toolbar, unbundled Vite modules and missing compression produce false findings). Above-the-fold LCP images get `loading="eager"` + `fetchpriority="high"` (carousel first slide, product hero, first collection card via `ProductCard priority`); everything else stays lazy. Keep `sizes` accurate for phones (the container leaves `calc(100vw - 32px)` below 640px).

## Conventions

- Branches: `feature/*` → PR into `main`.
- `.agents/skills/` holds project skills (accessibility, frontend-design, seo) worth reading for related work.
