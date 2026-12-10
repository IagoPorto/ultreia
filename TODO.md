# TODO

Brand and product work from the site review of 2026-12-06. Code-level debt lives in `TECHNICAL_DEBT.md`; items here link to it where they overlap. Ordered by priority.

The Ultreia ring is the main product, so it appearing several times on the home page (carousel, flagship section, first card) is intentional.

## 1. Confirm facts and fix content

- [x] **Texts checked against the photos (2026-12-10).** The "Azabache pendant" was really the "Peregrino · Ultreia" medallion on a leather cord: it is now the Peregrino pendant (`src/content/products/peregrino-pendant/`). The Camino bracelet, Camino chain necklace, both rectangular bracelets (red and blue cord, no enamel), the braided leather, shell thread, triple shells and shell drop bracelets were rewritten to match their photos in all 4 languages, and generic alt texts were made descriptive.
- [ ] **Ask the owners what the photos can't show**, then adjust the product files:
  - Camino bracelet: is the black cord leather? (it is listed as leather). Is the medallion frame gold, gold-plated or brass? Same question for the rose-gold-toned frame of the Camino chain necklace.
  - Shell drop bracelet: are the two black beads azabache? If so, add `azabache` to its materials.
  - Rectangular bracelets, triple shells and shell thread: what are the cords made of (cotton, waxed cord, leather)?
  - Gold cross pendant: solid gold or gold-plated silver, and are the red stones synthetic rubies (as the photo's file name says)?
  - Is there a real azabache pendant to photograph and add back to the collection?
- [ ] **Confirm the promises on every product page** with the owners before launch. Remove or change any that aren't true:
  - "Free shipping on orders over €50" / "Ships worldwide" (`product.trust.shippingDetail`, also in the home "Why Ultreia" section)
  - "30-day returns, no questions asked" (`product.trust.returnsDetail`). This is costly on made-to-order pieces, and EU law doesn't require returns for custom-made work.
  - the "Bestseller" badge on the ring
  - every price in `src/data/products.ts`
- [x] **Bug: every product page says "Etapa 01 — The flagship".** `ProductHero.astro` reuses `t.home.ring.waymark`. Give product pages their own waymark label (new key in all 4 locales).

## 2. Photography

The current photos are phone/Instagram exports (mostly 1080px), shot on different backgrounds. Some are held in fingers and some are blurry, so the collection looks uneven, and the white backgrounds turn into bright boxes on the dark site.

- [ ] Plan one consistent photo session. A phone, a light box and a tripod are enough if every shot is consistent:
  - the same background for every piece (Galician granite or dark slate fits the brand and the dark site), natural side light, the same angle and distance
  - 3–4 shots per piece: front, detail/back (engravings), worn on a hand or neck, and something that shows scale
  - shoot at full resolution (at least 2000px on the long side) and keep the originals out of chat apps, which recompress them
- [ ] Reshoot the blurry workshop photos (`artesania*.jpg`).
- [ ] Shoot pieces on the Camino: waymarks, scallop markers, the cathedral, pilgrims (with permission).
- [ ] After the session, decide dark vs. light theme. Dark works with dark-background photos; if photos stay on white, a warm light palette would look more coherent.
- [x] Fix the image box sizing so photos aren't cropped into tall strips on phones.

## 3. Brand and story

- [ ] **Put the maker on the About page:** his name, a portrait at the bench, how long he has been making jewelry, and a few sentences in his own words. The current copy is generic ("a small family workshop") and needs the owners' review anyway (`TECHNICAL_DEBT.md` item 2).
- [ ] **Use the real logo.** The packaging shows the ULTREIA logo with the two pilgrim figures; the site uses a plain italic text wordmark (`Wordmark.astro`). Get the logo as SVG and use it in the header, footer and favicon (put it in `public/favicon.svg` and run `pnpm icons` to regenerate the `.ico`, Apple and Android icons), so store customers recognise the brand online.

## 4. Make buying easier

- [x] **Add a WhatsApp button** on product pages (closing call to action) and in the Contact page card, with the piece pre-filled. Hidden until the number is set: **put the workshop's number in `WHATSAPP_NUMBER` (`src/config.ts`).**
- [ ] **Add the "where to buy" list of stores along the Camino** (`TECHNICAL_DEBT.md` item 4). Needs the store list.
- [ ] **Create a Google Business profile** for the workshop (and ask the stores to link to the site).
- [ ] Later, if online demand grows: a real checkout (Stripe payment links or Shopify) instead of the `mailto:` form (`TECHNICAL_DEBT.md` item 3).

## 5. Product management

Products are one file per piece, so adding or changing one means editing that file (a developer task for now).

- [x] **Hosting with automatic deploys**: GitHub Pages, published on every merge into `main` (`.github/workflows/deploy.yml`). Needs GitHub Actions enabled and Pages set to "GitHub Actions" in the repository settings.
- [ ] **A real domain** (e.g. `ultreia.gal`) instead of `iagoporto.github.io/ultreia/` (`TECHNICAL_DEBT.md` item 1).
- [x] **One file per product**: `src/content/products/<slug>/index.json` with its photos and its text in all four languages (validated at build).
- [x] **Add a "visible" switch** so sold-out or seasonal pieces can be hidden and brought back instead of deleted: `hidden: true` in the product's `index.json`.
