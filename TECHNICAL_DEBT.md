# Technical Debt

Open items as of 2026-12-06. Ordered roughly by priority within each section. Resolved items are removed; see git history for what was fixed and how.

## High

1. **No deploy pipeline or automated dependency updates.** CI is back (`.github/workflows/ci.yml`: lint, format, type check, tests, build on every PR), but there's no deploy job or hosting config, so releasing the site is manual. Renovate is gone too, so security updates rely on someone running `pnpm audit` by hand (the last one, on 2026-12-06, cleared 42 advisories including a critical Astro one). Re-add a deploy job and Renovate/Dependabot.
2. **Placeholder Open Graph image.** `public/og-image.svg` is a placeholder (see the note in `src/config.ts`). Most social platforms don't render SVG OG images at all, so link previews are currently blank. It needs a real 1200×630 JPEG/PNG before launch.

## Medium

3. **New copy needs owner and native-speaker review.** The About and Contact pages (added 2026-12-06) were written only from facts already on the site (family workshop in Santiago, materials, the Camino), with no names, dates or street address. They need the owners' review, and the es/gl/fr versions need a native speaker's pass, Galician especially. The same goes for the corrected photo alt texts.
4. **Contact relies on the visitor's mail app.** The form composes a `mailto:` because the site has no backend. Visitors without a configured mail client (common on shared or work computers) can't send from the form; they can still copy the address shown. A form service (or a serverless endpoint) would fix this, together with the §6.11 success panel and inline validation messages.
5. **The stores along the Camino aren't on the site.** Ultreia pieces are also sold in several shops along the Camino de Santiago, but the site (and `/llms.txt`) only describes made-to-order requests through the contact form. Add a "where to buy" list (store name, town, Camino stage, maybe a map link) in all four locales, mention it in `llms.txt` and the JewelryStore JSON-LD, and adjust the "made to order" copy so it doesn't imply that's the only way to buy. Needs the store list from the owners.

## Low

6. **Image boxes are sized by HTML attributes, not CSS.** Several image rules declare `aspect-ratio` (e.g. `.pd-hero__img` 1/1, `.pd-story__img` 3/2) but also `width: 100%` with no CSS height. The `height` attribute (800 for most) therefore wins and `aspect-ratio` is ignored: on a phone the product hero is ~375×800, not square. The `<Image>` components keep the old `width`/`height` values to preserve the current look. To follow the design system, set `height: auto` on those rules and decide the attributes from the intended aspect ratio, with a visual check.
7. **TypeScript 7 not adopted.** `@astrojs/check` (which runs `pnpm check`, including the i18n parity check) only supports TypeScript `^5 || ^6`. TS 7's native compiler drops the JS API it relies on. Upgrade once `@astrojs/check` supports TS 7. Everything else is on its latest major, and `pnpm audit` is clean.
8. **Migrate styling to Tailwind CSS.** Styles are plain CSS: tokens in `src/styles/tokens.css`, globals in `base.css`, and scoped `<style>` blocks in every component. Moving to Tailwind (v4, `@tailwindcss/vite`) would mean mapping the tokens into the `@theme` block (keeping the `--color-silver-300`-style names so `DESIGN_SYSTEM.md` still applies), then converting components one at a time, and removing their scoped styles. Things to watch: `DESIGN_SYSTEM.md` §12.5 only allows the font packages as new dependencies, so the spec needs updating first. `MenuOverlay` uses global styles toggled by `scripts/headerMenu.ts`, and `.wordmark` is a JS hook for the footprints easter egg, so both class names must survive. Every page needs a visual check on desktop and phone (and a Lighthouse mobile run, since CSS size affects first paint).
