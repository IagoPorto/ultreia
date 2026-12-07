# TODO

Brand and product work from the site review of 2026-12-06. Code-level debt lives in `TECHNICAL_DEBT.md`; items here link to it where they overlap. Ordered by priority.

The Ultreia ring is the main product, so it appearing several times on the home page (carousel, flagship section, first card) is intentional.

## 1. Confirm facts and fix content

- [ ] **Azabache pendant photo doesn't match its text.** The copy (`src/content/products/azabache-pendant/index.json`, all 4 languages) describes "a polished azabache stone set in sterling silver", but the photo (`collar-camino.jpg` in the same folder) is a silver "Peregrino · Ultreia" medallion with no azabache. Either photograph the real azabache pendant or rewrite the product (name, story, materials) to match the medallion.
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

- [ ] **Put the maker on the About page:** his name, a portrait at the bench, how long he has been making jewelry, and a few sentences in his own words. The current copy is generic ("a small family workshop") and needs the owners' review anyway (`TECHNICAL_DEBT.md` item 3).
- [ ] **Use the real logo.** The packaging shows the ULTREIA logo with the two pilgrim figures; the site uses a plain italic text wordmark (`Wordmark.astro`). Get the logo as SVG and use it in the header, footer, favicon and OG image (`TECHNICAL_DEBT.md` item 2), so store customers recognise the brand online.

## 4. Make buying easier

- [x] **Add a WhatsApp button** on product pages (closing call to action) and in the Contact page card, with the piece pre-filled. Hidden until the number is set: **put the workshop's number in `WHATSAPP_NUMBER` (`src/config.ts`).**
- [ ] **Add the "where to buy" list of stores along the Camino** (`TECHNICAL_DEBT.md` item 5). Needs the store list.
- [ ] **Create a Google Business profile** for the workshop (and ask the stores to link to the site).
- [ ] Later, if online demand grows: a real checkout (Stripe payment links or Shopify) instead of the `mailto:` form (`TECHNICAL_DEBT.md` item 4).

## 5. Let the owner manage products himself

Today a new product means editing `src/data/products.ts`, the four translation files and the media folder, which needs a developer.

- [ ] **Hosting with automatic deploys first** (Cloudflare Pages or Netlify free tier; `TECHNICAL_DEBT.md` item 1).
- [x] **One file per product**: `src/content/products/<slug>/index.json` with its photos and its text in all four languages (validated at build), so a CMS can edit them.
- [x] **Admin at `/admin/`** (Sveltia CMS, `ultreia-astro/public/admin/`): a Spanish form for photos, name, price, materials, story, details and translations. Each save is a commit to `main`.
  - [ ] Try it end to end before handing it over: in Chrome or Edge run `pnpm dev`, open `/admin/`, choose "Work with Local Repository" (the repo root), edit a piece and add a new one with a gallery photo, then run `pnpm build`. The build validates every product file, so a mismatch shows up there. Not done yet: it needs a Chromium browser with a folder picker or a GitHub token, so I could only confirm that the config loads.
  - [ ] Create a GitHub fine-grained token for your father (this repository only, Contents: read and write) and sign in with it once on his computer.
- [ ] **Make only Spanish or Galician required** in the form. Today English (`en`) is the default locale and holds the shared data, so the name, story and other texts must be written in English; ES/GL/FR are optional and fall back to English. Making Spanish the CMS default would change the file shape (`es` holds the data) and the site's fallback language, so decide that together with the copy review (`TECHNICAL_DEBT.md` item 3).
- [x] **Add a "visible" switch** so sold-out or seasonal pieces can be hidden and brought back instead of deleted: `hidden: true` on the product in `src/data/products.ts`.
