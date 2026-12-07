# Ultreia — Design System & Brand Specification

**Version:** 1.1 (authoritative; 1.1 adds the shell construction, logo, light/dark bands and the Astro inventory)
**Owner:** Designer (UI/UX)
**Audience:** Frontend Engineer (implementation), QA (verification), future features.
**Scope:** Showcase-first. No commerce (no cart/checkout/accounts), no backend. Product data is one JSON file per piece, edited by the owner through the admin (§12.3).

> This document is the single source of truth for Ultreia's digital identity. Every future feature must honor it. Repo conventions (i18n files, locale-prefixed routing) are preserved.

---

## 0. How to read this spec

- **Token names** are written as `namespace.name`, e.g. `color.silver.300`, `space.4`, `type.display.lg`. The Frontend Engineer maps every token to a CSS variable by converting dots to dashes and prefixing: `color.silver.300` → `--color-silver-300`, `space.4` → `--space-4`, `motion.duration.base` → `--motion-duration-base`. No token name is invented at implementation time; the full token inventory lives here.
- **Text in italics inside components** (e.g. *“Continue the way”*) is copy — every string is an i18n key, never hardcoded (see §10).
- **WCAG 2.2 AA** is the contrast floor. Ratios cited in §2 were computed from the exact hex values below; QA must re-verify after any palette change.

---

## 1. Brand narrative & design principles

**Ultreia** is the pilgrim's cry on the Camino de Santiago — *"onward, beyond."* It is a small, family-owned jewelry workshop in Santiago de Compostela, Galicia. Every piece is made to be worn on a life's journey: the Way of St. James is not a theme to decorate with, but the reason the brand exists. Materials are the pilgrim's own — **silver** (the metal of the road), **leather** (worn straps), **jet / azabache** (the black stone Galician pilgrims wore against the evil eye), touched occasionally by **steel** and **gold**. The hero is the **Ultreia ring**, the flagship piece. The tone is luxury that is *warm*: an artisan workshop at dusk, not a Paris fashion house.

### 1.1 Design principles

1. **Every page is a stage of the journey.**
   Pages read as sequential *etapas* (stages). Sections are waymarked and numbered; the user always knows where they are and what comes next ("Continue the way"). A page should feel walked, not scrolled.
2. **Material honesty.**
   The palette, textures, and photography derive from silver, leather, azabache, and stone. Nothing is glossy, glassy, or artificial. Surfaces look touched, worn, lit by dawn or dusk.
3. **Restraint is the luxury.**
   One accent color (gold) and one waymark color (camino yellow), both used sparingly. Generous whitespace. Hairline borders. Two elevations. No decorative clutter — decoration must earn its place as wayfinding or craft detail.
4. **Handcrafted warmth over cold perfection.**
   Warm neutrals, organic photography, serif display type with humanist irregularities. Nothing looks templated; nothing looks glitchy.
5. **The Way is waymarked.**
   The scallop shell and the Camino arrow are functional motifs: they mark sections, direct the next step, and signpost progress. They are never decoration without meaning.
6. **One hero at a time.**
   The Ultreia ring is the flagship and is featured with reverence on Home and Product Detail. Supporting pieces never compete on the same stage.

---

## 2. Color system

The palette is derived from the materials: **silver** (greys), **azabache** (warm jet-black), **leather** (browns), **gold** (precious accent), **camino** (scallop-arrow yellow, used sparingly), plus two earth-family semantic colors (terracotta for error, moss for success) required for accessible states.

### 2.1 Material scales (raw tokens)

| Token | Hex | Use |
|---|---|---|
| `color.silver.100` | `#F5F4F2` | Lightest warm grey — inset panels (light theme) |
| `color.silver.200` | `#E6E4E0` | Hairline borders (light), disabled fills |
| `color.silver.300` | `#D2CFCA` | Strong borders (light), secondary text (dark) |
| `color.silver.400` | `#B4B0A9` | Disabled text/fills (light) |
| `color.silver.500` | `#938E86` | Muted text (dark), disabled text (dark) |
| `color.silver.600` | `#746F68` | Muted text (light, meta-only) |
| `color.silver.700` | `#57534D` | Strong muted text (light) |
| `color.silver.800` | `#3D3A35` | Hover states on light, text on light alt surfaces |
| `color.silver.900` | `#26231F` | Deep grey text (light) |
| `color.azabache.900` | `#17120E` | **Primary black** — text on light, backgrounds on dark |
| `color.azabache.800` | `#211B15` | Dark alt surfaces |
| `color.azabache.700` | `#2E261F` | Dark borders (hairline), hover on dark |
| `color.azabache.500` | `#4C4136` | Dark strong borders, raised dark surfaces |
| `color.leather.100` | `#EFE6DA` | Warm tint backgrounds, subtle section tints |
| `color.leather.200` | `#DECDB8` | Illustration tints |
| `color.leather.300` | `#C8AF92` | Photography overlay scrims |
| `color.leather.400` | `#AC8D6C` | Decorative gold-adjacent warm mid-tone |
| `color.leather.500` | `#8F7152` | Photographic / decorative |
| `color.leather.600` | `#71593E` | Warm secondary text (light, large sizes) |
| `color.leather.700` | `#56432E` | **Secondary text (light)**, secondary button bg |
| `color.leather.800` | `#3F3021` | Hover for secondary buttons, deep warm text |
| `color.leather.900` | `#2C2015` | Deepest leather |
| `color.gold.200` | `#F0DFB4` | Gold tint fills |
| `color.gold.300` | `#E6CC8C` | Gold accent text/graphics on dark |
| `color.gold.400` | `#D8B568` | Gold accents on dark (icons, scallop strokes) |
| `color.gold.500` | `#C69C45` | **Gold button bg** (always with azabache text) |
| `color.gold.600` | `#A67E32` | Gold graphics on light; gold text on light (large only) |
| `color.gold.700` | `#856226` | **Gold text on light** (normal sizes, 5.17:1) |
| `color.camino.300` | `#F9E29B` | Arrow fill on dark (soft) |
| `color.camino.400` | `#F4CC5F` | Arrow fill on dark |
| `color.camino.500` | `#EDB52B` | **Arrow yellow (dark backgrounds)** — the waymarker |
| `color.camino.600` | `#C89217` | Decorative only on light (never text) |
| `color.camino.700` | `#9C700F` | **Arrow yellow (light backgrounds)** — 4.12:1 |

### 2.2 Semantic tokens — Light theme

| Token | Value | Usage rule |
|---|---|---|
| `color.bg.base` | `#FAF6F0` | Default page background — warm paper |
| `color.bg.alt` | `#F1EAE0` | Alternate section background (stone) |
| `color.bg.surface` | `#FFFFFF` | Cards, raised surfaces, form fields |
| `color.bg.inset` | `silver.100` | Inset wells, code-like meta, table zebra |
| `color.bg.dark` | `azabache.900` | Always-dark bands (hero, footer, ring feature) |
| `color.text.primary` | `azabache.900` | Headlines & body |
| `color.text.secondary` | `leather.700` | Secondary paragraphs, captions |
| `color.text.muted` | `silver.600` | Meta only (dates, legal, disclaimers) — 4.63:1 |
| `color.text.muted.strong` | `silver.700` | Muted text needing emphasis — 7.09:1 |
| `color.text.gold` | `gold.700` | Precious accents in running text — 5.17:1 |
| `color.border.default` | `silver.200` | Hairlines on light |
| `color.border.strong` | `silver.300` | Input borders, dividers needing presence |
| `color.interactive.primary.bg` | `azabache.900` | Primary button |
| `color.interactive.primary.hover` | `azabache.700` | Primary button hover |
| `color.interactive.primary.text` | `#FFFFFF` | Primary button label — 18.6:1 |
| `color.interactive.secondary.bg` | `leather.700` | Secondary button |
| `color.interactive.secondary.hover` | `leather.800` | Secondary button hover |
| `color.interactive.secondary.text` | `#FFFFFF` | Secondary button label — 9.38:1 |
| `color.interactive.gold.bg` | `gold.500` | Gold button (dark bands) |
| `color.interactive.gold.hover` | `gold.400` | Gold button hover |
| `color.interactive.gold.text` | `azabache.900` | Gold button label — 7.3:1 |
| `color.focus.ring` | `gold.600` | Focus outline on light — 3.45:1 vs bg.base |
| `color.semantic.error` | `#A03B2B` | Error text/borders on light — 6.18:1 |
| `color.semantic.success` | `#4A5D3A` | Success text on light — 6.68:1 |
| `color.scallop` | `gold.600` | Shell stroke (`gold.400` on dark and in dark bands) |
| `color.waymark` | `gold.700` | Waymark eyebrow (`gold.300` on dark) |
| `color.scallop.watermark` | `silver.100` | Shell watermark, at 12% opacity, dark bands only |

### 2.3 Semantic tokens — Dark theme (auto via `prefers-color-scheme: dark`)

| Token | Value | Usage rule |
|---|---|---|
| `color.bg.base` | `azabache.900` | Page background |
| `color.bg.alt` | `azabache.800` | Alternate section background |
| `color.bg.surface` | `azabache.700` | Raised surface (cards) |
| `color.bg.inset` | `#100C09` | Inset wells (darker than base) |
| `color.text.primary` | `silver.100` | Headlines & body — 16.9:1 |
| `color.text.secondary` | `silver.300` | Secondary text — 11.97:1 |
| `color.text.muted` | `silver.500` | Meta text — 5.72:1 |
| `color.text.gold` | `gold.300` | Gold accents on dark — 11.85:1 |
| `color.border.default` | `azabache.700` | Hairlines on dark |
| `color.border.strong` | `azabache.500` | Strong borders on dark |
| `color.interactive.primary.bg` | `gold.500` | Primary action inverts to gold on dark |
| `color.interactive.primary.hover` | `gold.400` | |
| `color.interactive.primary.text` | `azabache.900` | 7.3:1 |
| `color.interactive.secondary.bg` | `silver.100` | Secondary on dark |
| `color.interactive.secondary.hover` | `silver.300` | |
| `color.interactive.secondary.text` | `azabache.900` | |
| `color.focus.ring` | `gold.300` | Focus outline on dark — 11.85:1 |
| `color.semantic.error` | `#D9735A` | Error text on dark — 5.8:1 |
| `color.semantic.success` | `#9CB38A` | Success text on dark — 8.17:1 |

**Theme mechanics.** Default theme is light. Dark is applied automatically via `prefers-color-scheme: dark`; a `.theme-dark` / `.theme-light` class on `<html>` overrides for manual toggling (no toggle UI in v1). Dark-band sections (`color.bg.dark`) are always dark in both themes and always use dark-theme text tokens. **Never mix light-theme text tokens on dark backgrounds.**

### 2.4 Verified contrast matrix (WCAG 2.2 AA)

| Pairing | Ratio | Status | Allowed for |
|---|---|---|---|
| `text.primary` on `bg.base` / `surface` | 17.3–18.6:1 | **AAA** | All text |
| `text.primary` (`silver.100`) on dark `bg.base` | 16.9:1 | **AAA** | All text |
| `text.secondary` (`leather.700`) on `bg.base` | 8.72:1 | **AAA** | All text |
| `text.secondary` (`silver.300`) on dark | 11.97:1 | **AAA** | All text |
| `text.muted` (`silver.600`) on `bg.base` | 4.63:1 | **AA** | Normal text, meta only |
| `text.muted.strong` (`silver.700`) on `bg.base` | 7.09:1 | **AAA** | All text |
| `text.muted` (`silver.500`) on dark | 5.72:1 | **AA** | Normal text, meta only |
| `text.gold` (`gold.700`) on `bg.base` | 5.17:1 | **AA** | Normal text (precious accents) |
| `text.gold` (`gold.300`) on dark | 11.85:1 | **AAA** | All text |
| `gold.600` on `bg.base` | 3.45:1 | AA graphics | Icons, large text (≥24px / 19px bold), focus ring |
| `white` on `interactive.primary.bg` | 18.6:1 | **AAA** | Button labels |
| `azabache.900` on `gold.500` | 7.3:1 | **AAA** | Gold button labels |
| `azabache.900` on `camino.500` | 9.96:1 | **AAA** | Text on arrow yellow (dark bands) |
| `azabache.900` on `camino.400` | 12.09:1 | **AAA** | Text on arrow yellow (dark bands) |
| `camino.700` on `bg.base` | 4.12:1 | AA graphics | Arrows/waymarks on light |
| `semantic.error` on light | 6.18:1 | **AAA** | Error text |
| `semantic.error` on dark | 5.8:1 | **AA** | Error text |
| `semantic.success` on light / dark | 6.68 / 8.17:1 | **AA/AAA** | Success text |

**Hard rules**
- `gold.500`/`gold.600` never carry white text (2.5–3.7:1, fail). Gold buttons always use `azabache.900` labels.
- `camino.500` never carries white text (2.77:1, fail). Use azabache text on yellow.
- `silver.400` on light (2.01:1) and `silver.300` on light are **disabled-only** — never readable text.
- On light backgrounds, camino yellow text is forbidden; use `camino.700` for waymark graphics, `gold.700` for gold text.
- Section dividers and hairline borders (non-text) only need 3:1 vs adjacent — `border.default`/`border.strong` satisfy this against `bg.base`/`surface`.

---

## 3. Typography

### 3.1 Families

| Role | Family | Fallback stack | Rationale |
|---|---|---|---|
| Display | **Fraunces** (variable: wght 300–600 + opsz; use italic for accents) | `Georgia, 'Times New Roman', serif` | High-end serif with humanist "wonk" — artisan warmth, not fashion-house coldness. Full latin-ext (ES/GL/FR accents incl. ¡¿). |
| Body | **Public Sans** | `system-ui, -apple-system, Segoe UI, sans-serif` | Warm humanist sans, superb legibility at small sizes, latin-ext complete. |
| Mono (rare: dimensions, hallmarks) | `ui-monospace, 'SF Mono', Menlo, monospace` | — | For product dimensions/metadata only. |

**Loading note (Frontend Engineer):** load Fraunces with only the used axes (`wght` 300–600, `opsz`), subset to `latin-ext`. Use `@fontsource-variable/fraunces` + `@fontsource/public-sans` (the only new dependencies this spec forces — no other libraries anywhere).

### 3.2 Type scale

All sizes in `rem`. Fluid values use `clamp(min, vw, max)`; only display sizes are fluid.

| Token | Size (desktop) | Fluid range | Weight | Line-height | Letter-spacing | Use |
|---|---|---|---|---|---|---|
| `type.display.3xl` | 4rem | `clamp(2.75rem, 6vw, 4rem)` | 400–600 | 1.05 | −0.02em | Hero headline (Home) |
| `type.display.2xl` | 3rem | `clamp(2.25rem, 4.5vw, 3rem)` | 400–500 | 1.08 | −0.015em | Page titles, ring feature name |
| `type.display.xl` | 2.5rem | `clamp(2rem, 3.6vw, 2.5rem)` | 400–500 | 1.12 | −0.015em | Section titles, product name |
| `type.display.lg` | 2.125rem | `clamp(1.75rem, 3vw, 2.125rem)` | 400–500 | 1.15 | −0.01em | Subsection titles, card titles |
| `type.display.md` | 1.625rem | fixed | 500 | 1.2 | −0.01em | Card titles, quote lead-ins |
| `type.display.sm` | 1.375rem | fixed | 500 | 1.25 | 0 | Small card titles, related piece names |
| `type.body.lg` | 1.25rem | fixed | 400 | 1.6 | 0 | Lead paragraphs |
| `type.body.md` | 1.0625rem | fixed | 400 | 1.65 | 0 | **Base body text** |
| `type.body.sm` | 0.9375rem | fixed | 400 | 1.6 | 0 | Secondary text, captions, form help |
| `type.body.xs` | 0.8125rem | fixed | 400 | 1.5 | 0 | Meta, legal, photo credits |
| `type.eyebrow` | 0.75rem | fixed | 600 | 1.4 | **+0.12em, UPPERCASE** | Section eyebrows, waymark labels, badges, nav? (nav uses body.sm) |
| `type.label` | 0.875rem | fixed | 600 | 1.4 | +0.04em | Button labels, form labels, price |

**Usage rules**
- Display type: `Fraunces`, weight 400–500 at rest; 600 only for short emphasis words. Never bold the entire headline. Italic (`Fraunces` italic) is reserved for: pull-quotes, the wordmark, and one accent word per headline (e.g. *"onward"*).
- Body text: `Public Sans`, 400; 500 for inline emphasis, 600 for bold labels only. Avoid 700+.
- Headlines may run to **two lines max** on mobile, three on desktop; copy constraints in §10.
- Price is always `type.label` weight 600, never display serif, never italic.
- Eyebrows (`type.eyebrow`) are the waymark voice: `color.text.gold` on light, `gold.300` on dark, preceded by a scallop glyph or "Etapa 0X —" label (see Waymark, §6).

### 3.3 Text expansion (en/es/gl/fr)

French and Spanish run ~20–25% longer than English; Galician ~15%; German-style noun-stacking is not a concern (all four are Latin scripts, LTR). Rules:

- Component containers must **never** rely on fixed heights or single-line truncation for text; headline sizes assume worst-case FR length at every breakpoint.
- Buttons/labels: allow wrapping, minimum width `space.8` (64px), generous horizontal padding — never `white-space: nowrap` on localized strings.
- Nav labels keep to one short word per locale ("Collections · Colección · Coleccións · Collections"). Ellipsis is forbidden in nav, buttons, and headlines; allowed only on product names in grid cards (`-webkit-line-clamp: 2`).
- Headline copy constraint for all locales: **≤ 42 characters (EN baseline)**; the FE enforces a `max-width: 12ch`-equivalent measure via `container` width, not by clamping text.
- If a string overflows its layout in QA, the fix is copy, not font-size tricks. QA verifies FR + GL at 320px and 375px widths.

---

## 4. Spacing, layout & grid

### 4.1 Spacing scale (base 4)

| Token | Value | Typical use |
|---|---|---|
| `space.1` | 0.25rem (4px) | Icon-to-label gap |
| `space.2` | 0.5rem (8px) | Dense internal padding, badge padding |
| `space.3` | 0.75rem (12px) | Small gaps, input padding |
| `space.4` | 1rem (16px) | Default component padding, card inner padding |
| `space.5` | 1.5rem (24px) | Card gap, form field stack |
| `space.6` | 2rem (32px) | Grid gutters (desktop), section head to content |
| `space.7` | 3rem (48px) | Mobile section padding |
| `space.8` | 4rem (64px) | Component cluster gaps |
| `space.9` | 6rem (96px) | **Desktop section padding (top/bottom)** |
| `space.10` | 8rem (128px) | Full-bleed band breathing room |

Rhythm: sections use `space.9` vertical padding on desktop, `space.7` on mobile — no exceptions except dark bands, which may add `space.9` horizontal on wide screens for the photo bleed effect.

### 4.2 Breakpoints

| Token | Value | Behavior |
|---|---|---|
| `bp.mobile` | < 640px | Single column, gutter 16, page margin 16 |
| `bp.tablet` | 640–1023px | 2-col grids, gutter 24, page margin 24 |
| `bp.desktop` | ≥ 1024px | 12-col grid, centered container, page margin 32 |

### 4.3 Grid

- **Container:** `max-width: 1200px`, centered, horizontal padding per breakpoint above (`--container-padding`).
- **Prose measure:** content columns capped at `720px` (`--measure-prose`) — body text never spans the full 1200px.
- **Columns:** 12 on desktop, 4 on mobile (tablet splits the 4). No 8/16 hybrid — 12 is the only desktop grid.
- **Gutter:** 24px desktop, 16px mobile (use `space.5`/`space.4`).
- **Grid patterns (12-col):**
  - `grid.pattern.full` — 12 (hero media)
  - `grid.pattern.split` — 5 + 7 or 7 + 5 (text/photo splits, with the photo bleeding to the container edge on one side)
  - `grid.pattern.thirds` — 4 + 4 + 4 (value props, pillars)
  - `grid.pattern.cards` — 3 × 4 (product grid) collapsing to 2 × tablet, 1 × mobile
  - `grid.pattern.prose` — 3/12 offset 4.5 → content column 720px centered
- **Photo bleed:** on `grid.pattern.split`, the photo column may extend to the viewport edge (`margin-inline: calc(50% - 50vw)` pattern) on desktop; on mobile all media returns to the 16px margin.

---

## 5. Radii, borders, shadows, elevation

Luxury = restraint. Three radii that matter, hairline borders only, two elevation levels.

### 5.1 Radii

| Token | Value | Applies to |
|---|---|---|
| `radius.xs` | 4px | Small chips, scallop glyph containers, thumbnails |
| `radius.sm` | 8px | Inputs, selects, textareas, small cards |
| `radius.md` | 12px | Buttons, product cards, feature cards |
| `radius.lg` | 20px | Large containers, mobile menu panel, modals |
| `radius.pill` | 999px | Badges, language chips, carousel dots |
| `radius.full` | 50% | Avatar-style circular elements, shell medallions |

**Rule: photography is never rounded.** Hero images, product photos, gallery media keep square corners (`border-radius: 0`) — they read as printed plates. Radii apply to frames/containers, not to the image content.

### 5.2 Borders

| Token | Value | Use |
|---|---|---|
| `border.width.hairline` | 1px | All borders, dividers |
| `border.width.focus` | 2px | Focus rings |
| Light: `border.default` / `border.strong` | `silver.200` / `silver.300` | §2.2 |
| Dark: `border.default` / `border.strong` | `azabache.700` / `azabache.500` | §2.3 |

Rules: divide with whitespace first, hairline second. One horizontal hairline between header and page. Card dividers only inside dense information (product details). **No 2px+ borders except focus.** Gold hairlines (`gold.600`/`gold.400`) are permitted only as the single accent rule under section titles and around the ring feature — one per page section, max.

### 5.3 Shadows & elevation

| Token | Value | Use |
|---|---|---|
| `shadow.none` | none | Default for everything flat |
| `shadow.xs` | `0 1px 2px rgba(26, 21, 18, 0.06)` | Default resting card surface (barely there) |
| `shadow.md` | `0 4px 16px rgba(26, 21, 18, 0.10), 0 1px 3px rgba(26, 21, 18, 0.06)` | Hover elevation, sticky header, modals |
| `shadow.lg` | `0 12px 32px rgba(26, 21, 18, 0.16)` | Hero overlay scrim, full-screen menu (rare) |
| `shadow.focus` | `0 0 0 2px <bg>, 0 0 0 4px color.focus.ring` | Focus ring (double-ring: bg-colored gap) |

Rules:
- **Two elevations total** (resting `shadow.xs`, raised `shadow.md`). `shadow.lg` only for overlays over photography.
- On dark surfaces, shadows are invisible — elevation is expressed by lifting the surface one step (`bg.surface` `azabache.700` vs `bg.alt` `azabache.800`) plus a `border.default` hairline. QA: never rely on shadow alone to separate elements on dark.
- Hover elevation changes by exactly one level (`xs → md`), never two.
- Cards lift on hover by `translateY(-2px)` **plus** `shadow.md`; nothing floats higher.

---

## 6. Component spec

Conventions for all components:
- **Interactive minimum height 44px** (`--touch-min`), 48px for primary CTAs. Widths ≥ 44px.
- Every interactive element has a visible `focus-visible` ring (`shadow.focus`), never removed.
- All copy via i18n keys (§10); all icons `aria-hidden` unless they are the only affordance (then they get `aria-label` via key).
- States to spec for every control: **default, hover, focus-visible, active (pressed), disabled, loading (where applicable)**. Disabled = `opacity: 0.45` on the control (silver.400 fill on light), cursor `not-allowed`, and it is exempt from contrast (WCAG) but should remain readable.

### 6.1 Waymarking primitives (brand motif system)

Three reusable primitives carry the Camino identity. They are the *only* decorative elements allowed — all other decoration is photography.

| Component | Spec |
|---|---|
| **`Scallop`** | SVG shell glyph (construction in §6.1.1), drawn as a continuous 1.5px stroke at every size (never filled solid). Available sizes: 16 / 24 / 48 / 96px. Stroke color: `color.scallop` (`gold.600` on light, `gold.400` on dark). Watermark: `color.scallop.watermark` at 12% opacity, on dark bands only. Used in: Waymark (16px), Contact card, Footer watermark, flagship/product hero watermark, favicon, OG image, 404 page. Never animate the shell. Rotations: 0° only — a rotated shell is clutter. |
| **`Waymark`** | Section signpost = small scallop (16px) + eyebrow text `Etapa 0X — <label>`, in `type.eyebrow`, `color.text.gold` (light) / `gold.300` (dark). Sits above section titles. Every major section of a page is a numbered *etapa*; numbering restarts per page. Purpose: the user always knows which stage of the journey they're on. |
| **`Arrow` ("Continue the way")** | Directional CTA link: text + camino arrow (`→` glyph or SVG chevron, 14px) in `camino.700` on light / `camino.500` on dark. Used only to point to the *next* destination: "Continue the way" (next section), "Return to the road" (back link), "Find your piece" (to collections). Arrow moves 4px right on hover (`translateX(4px)`), never rotates. Never used for "back/up" semantics except as the only back affordance on Product Detail breadcrumbs. |

**Golden rules:** one scallop glyph per section (usually the one in its Waymark) plus, on dark bands only, at most one 12% watermark behind the content; cards and lists inside a section never get their own shell icon (number them `01`, `02`… in Fraunces italic `color.text.gold` instead). Arrows always mean "onward," waymark graphics are `aria-hidden="true"` (decorative), and the camino arrow is never used as a bullet in prose.

#### 6.1.1 Shell construction

The shell is a Camino scallop (*Pecten maximus*) seen from outside, hinge down. It must read as a scallop at 16px, not as a fan, a balloon or an umbrella. The master drawing is `Scallop.astro`; `public/favicon.svg` and `public/og-image.svg` reuse the same paths.

- **Grid:** 48×48 viewBox, symmetric about x = 24. Rim top at y ≈ 4.5, hinge line at y = 42.6.
- **Rim:** 7 rib ends on an ellipse (center 24,40; radii 19.5 × 32) spread ±64° from vertical, joined by 6 outward bulges, so the edge is scalloped, never one smooth curve.
- **Ribs:** 5 straight ribs from the beak (24,40) to the inner notches of the rim; the two outer notches are the sides of the shell. Ribs always reach the rim.
- **Ears (auricles):** two small wings either side of the beak, closed by a straight hinge line. They are what makes the glyph a scallop; never drop them.
- **Stroke:** 1.5px, round caps and joins, `vector-effect: non-scaling-stroke`, so it is 1.5px at 16px and at 96px alike. The favicon (no CSS) uses a 3.2-unit stroke on a 0.8-scaled shell.
- **Minimum size:** 16px. Below that use the wordmark, not the shell.

### 6.2 `Button`

**Anatomy:** container (44/48px min-height, `radius.md`, `type.label` 600, padding `0 space.5`), optional leading icon (16px), label.

Variants:

| Variant | Default | Hover | Active | Notes |
|---|---|---|---|---|
| **Primary** | bg `interactive.primary.bg`, text `interactive.primary.text` | bg `interactive.primary.hover` | bg azabache.900, translateY(0) | The default call-to-action on light sections |
| **Gold** | bg `gold.500`, text azabache.900 | bg `gold.400` | bg `gold.600` | Used ONLY on dark bands/heroes — never on light backgrounds |
| **Secondary** | bg `leather.700`, text white | bg `leather.800` | bg `leather.800` | For secondary actions on light; on dark bands use ghost instead |
| **Ghost** | transparent, 1px `border.strong`, text `text.primary` | bg `bg.inset` (light) / `bg.surface` (dark), border `text.primary` | — | On dark bands: border `silver.300`, text `silver.100`, hover bg `azabache.700` |

Sizes: `sm` (44px), `md` (48px), `lg` (56px, only hero CTAs). Full-width on mobile when placed in a 1-col grid. Loading state: label swaps to "…" with `aria-busy`, or a 16px spin ring in current text color (CSS only). Disabled: §6 convention. Focus: `shadow.focus`.

### 6.3 `Link` (inline text link)

**Anatomy:** text + underline. Underline drawn via background-image gradient (hairline, `currentColor`), always present at rest (not hover-only — meets WCAG 1.4.1 non-color distinction). Hover: underline thickens to 2px and shifts to `gold.600`/`gold.400`; `transition: background-size 250ms`. Focus: `shadow.focus` ring. External links (rare): trailing external glyph, no `target` unless necessary (and then `rel="noreferrer noopener"`).

### 6.4 `Header` (navigation)

**Anatomy (desktop):** sticky top; bg `color.bg.base` @ 92% + `backdrop-filter: blur(8px)`; bottom hairline `border.default`; height 72px. Three zones in a 12-col grid: left nav (Collections, About), center **wordmark** (text "Ultreia" in `Fraunces` italic 600, `type.display.md`, always `text.primary`/`silver.100` — no image dependency), right cluster (Contact link + `LanguageSelector`). Active route: wordmark-adjacent scallop dot (8px, `gold.600`) under the nav item + text in `text.primary` weight 600.

**Mobile (<640px):** height 64px; left = hamburger button (44×44, three 2px hairlines, gold on open), center = wordmark, right = compact language button. Menu: full-screen overlay (`bg.dark`), links at `type.display.lg` in `silver.100` with `space.5` between, each with a Waymark number ("01", "02"…), staggered entrance 60ms (max 4), close on: X button, `Escape`, route change, or link tap. Body scroll locked while open. `aria-expanded` on the toggle; menu is a `nav` with `aria-label` key.

**Behavior:** header always sticky on every page; it never hides on scroll. Skip link ("Skip to content") is the first focusable element, visually hidden until focused.

### 6.5 `LanguageSelector`

**Anatomy:** one compact button (44px min) showing the current locale's **native** name ("English", "Español", "Galego", "Français") + chevron; opens a small popover (`bg.surface` / `bg.alt` on dark, `shadow.md`, `radius.md`) listing the four languages in native names, current one marked with a gold dot. States: hover bg `bg.inset`; focus `shadow.focus`; open state `aria-expanded="true"`, chevron rotates 180°. Closes on: selection, `Escape`, outside click. Keyboard: roving tabindex or arrow keys within popover (choose arrow-key navigation; keep it simple: standard tab order within, Escape closes). **No full-screen language modal** — a popover is enough for four languages. Changing locale updates `lang`/`dir` on `<html>` and persists to `localStorage` + `<html lang>`.

### 6.6 `Footer`

**Anatomy:** `bg.dark`, top gold hairline (`gold.600` at 40% opacity). Three columns (12-col: 5/4/3):
1. **Brand** — wordmark (Fraunces italic), descriptor *"Jewelry inspired by the Camino de Santiago"*, city line *"Santiago de Compostela · Galicia · España"*, scallop watermark (12% `color.scallop.watermark`, bottom-right). The footer is a dark band in both themes and paints its own `bg.base` (§7.7).
2. **Explore** — nav links (Collections, About, Contact) as `Link` items in `silver.300`, `space.2` stacked.
3. **Contact** — email (mailto), workshop hours, `LanguageSelector` compact.
Bottom bar: hairline `border.default` (dark variant), row with © year + *"All rights reserved"* (`text.muted` dark = silver.500), *"Designed & crafted in Santiago de Compostela"*, credits. Year rendered via `Intl.DateTimeFormat` year, not hardcoded.

### 6.7 `ProductCard`

**Anatomy (grid card):** media (4:5, `radius.md` frame, square corners on the image), optional top-left `Badge`, bottom content: name (`type.display.sm`), material line (`type.body.xs`, `text.secondary`/`text.muted`), price (`type.label` 600). Whole card is a single link to `/products/:slug`.

States: rest `shadow.xs`; hover — lift `translateY(-2px)` + `shadow.md`, image scales to 1.03 over 600ms (`overflow: hidden` on frame), a "View piece" affordance fades up over the image bottom (`bg.dark` gradient scrim, 20px tall, `silver.100` label); focus — `shadow.focus` on the frame; active — translateY(0). Loading — media area shows `Skeleton` (§6.13). Image `alt` = product name key; `width`/`height` set to avoid CLS (4:5 ratio).

### 6.8 `HeroProduct` (the Ultreia ring feature)

The flagship stage. **Anatomy (desktop):** full-bleed `bg.dark` band, 12-col grid: left 5 = copy, right 7 = ring photography. Left: `Waymark` (*"Etapa 00 — The flagship"*), name in `type.display.2xl` `silver.100` with the word *"onward"* italic, lead paragraph (`type.body.lg`, `silver.300`), CTA row: Gold button *"Discover the ring"* (→ product detail) + Ghost button *"Explore collections"*. Right: ring photo in a 1:1 frame, gold hairline border frame offset 8px behind it (the only permitted double-frame), soft 12% scallop watermark behind the photo. A single gold hairline under the whole band closes the stage. **Mobile:** stacked — copy first, photo full-width below, CTAs full-width.

Reverence rules: only one HeroProduct per site (Home). No other element on the band may use `gold.500`. The photo is the same hero shot used on Product Detail (photography continuity).

### 6.9 `Carousel` / `Gallery`

Two modes:
- **Home `Carousel`** (full-bleed hero strip, 3–5 photographs of the Way/craft): CSS scroll-snap, native swipe, prev/next 44px ghost buttons (only at tablet+; mobile relies on swipe + dots), dot indicators (`radius.pill`, 8px, active dot 24px wide gold), `aria-roledescription="carousel"`, each slide `aria-label` keyed, region `aria-live="polite"`. **No autoplay** (restraint + a11y). Slides: 16:7 desktop, 4:5 mobile crops.
- **Product `Gallery`** (Product Detail): main image 4:5 + 4 thumbnails; thumbnails are radio-style buttons (44px min, active = 2px gold ring). Selecting a thumb swaps main image with a 250ms crossfade (opacity only). Prev/next keyboard arrows when a thumb has focus.

### 6.10 Photo treatment (jewelry photography style guide)

Non-negotiable art direction for all imagery:
- **Light:** warm directional light, dawn or dusk (2800–4000K), soft shadows, never flat studio floods, never harsh speculars on silver (silver is photographed with a matte/diffused highlight to show patina, not glare).
- **Surfaces:** aged oak workbench, worn leather strap, river stone, raw linen, a slab of azabache. Never pure-white seamless; never glass/acrylic props.
- **Subjects:** the piece, or a pilgrim/craftsman's hands wearing it (weathered, honest). Shallow depth-of-field for hallmark macros. No floating products on transparent backgrounds.
- **Ratios:** product card 4:5; hero 16:7 (desktop) / 4:5 (mobile); story/essay 3:2; detail macros 1:1. All crops delivered at 2× (min 1200px wide for cards).
- **Grade:** +warmth, raised blacks (slight matte), unified white balance across a shoot; consistent color temperature across all pages.
- **Alternative text:** every image gets descriptive alt via key (what the piece is, material, setting) — never "image".
- **One background per collection:** every product's main photo is shot on the same surface, light, angle and distance, so the grid reads as one collection. Phone + light box + tripod is enough if it is consistent.
- **Per piece:** 3–4 shots — front (main, 4:5), detail/back for engravings (1:1), worn on a hand or neck, one that shows scale. Long side ≥ 2000px, originals kept out of chat apps (they recompress).
- **Current state (to retire):** most product photos today are phone exports on white or mixed backgrounds. They are accepted until the planned shoot (`TODO.md` §2); new photos added through the admin follow this guide, not the old ones.

### 6.11 Forms (Contact, and any future form)

Anatomy: visible label above each field (`type.label`, `text.secondary`), field = `bg.surface` (light) / `bg.alt` (dark), 1px `border.strong`, `radius.sm`, height 48px, padding `0 space.4`; textarea min-height 144px. Placeholder text is auxiliary only (labels are always visible). Focus: `shadow.focus`. Error: `border.semantic.error` + error message `type.body.sm` `semantic.error` below field, `aria-describedby` linking field to message, `aria-invalid="true"` on field. Success: inline success panel (scallop + `semantic.success` message) replaces the form. Submit button: `Button primary`, loading = "Sending…" with `aria-busy`; disabled until fields valid (but never disabled pre-touch — validate on blur/submit).

### 6.12 `Badge` (pillar chip)

Small `radius.pill` label: 8px/20px padding, `type.eyebrow` at 0.625rem, bg `bg.surface` + 1px `border.strong` on light; on dark: bg `azabache.700` + border `azabache.500`. Variants: **neutral** (default), **gold** (gold.200 bg, gold.700 text on light; gold.300 text on dark with transparent bg). Used for: "New", "Bestseller", "Limited", material tags, filter chips. Filter chips are `role="group"` radio buttons — selected chip = gold fill (`gold.500` bg + azabache text, or `gold.600` border + `gold.700` text on light).

### 6.13 `Skeleton` / `EmptyState` / `ErrorState`

- **Skeleton:** media placeholder = `bg.inset` (light) / `bg.surface` (dark) with a gentle opacity pulse (1 → 0.6 → 1, 1.4s, `motion.duration.slow`), plus 2–3 text-line bars (60% width). Shown while images load (`loading="lazy"` on below-fold media).
- **EmptyState** (e.g. empty collection filter): centered scallop (24px, `gold.600`/`gold.400`), message *"Nothing on this stretch of the Way yet"*, ghost button *"Show all pieces"* (resets filters). Never a bare blank grid.
- **ErrorState:** band with `semantic.error` text + retry button (primary). Image-failure fallback: `Scallop` glyph + `alt` text in a `bg.inset` frame.

### 6.14 `Breadcrumbs` (Product Detail only)

`type.body.xs`, `text.muted`: `Home / Collections / <Category> / <Product name>`. Separator is the camino arrow (→) in `camino.700`/`camino.500` at 12px — the one sanctioned "backward" use is the arrow pointing left on the final "Back to collections" action, rendered as `Arrow` component. Current page: `text.primary`, `aria-current="page"`, not a link.

### 6.15 `Section` + `SectionHead`

`Section` = horizontal band: variant **light** (`bg.base`), **stone** (`bg.alt`), **dark** (`bg.dark`); padding `space.9`/`space.7` (desktop/mobile); optional gold hairline top for dark bands. `SectionHead` = centered (or left-aligned on split layouts) cluster: `Waymark` + title (`type.display.xl`) + lead (`type.body.lg`, `text.secondary`), max-width 720px. One Waymark per section.

### 6.16 Logo and wordmark

- The brand's own mark is the **ULTREIA logo with the two pilgrim figures** used on the packaging. Store customers know it, so the site should use it too: header, footer, favicon and OG image. Until the owners supply it as SVG, the site uses the text wordmark (`Wordmark.astro`: "Ultreia" in Fraunces italic 600) and the shell favicon.
- When the logo arrives: keep a full version (pilgrims + ULTREIA) for the footer and OG image and a compact one (pilgrims or ULTREIA alone) for the header at 64–72px tall; clear space = the height of the "U" on every side; `silver.100` on dark bands, `azabache.900` on light; never recolor it gold or place it on a photo without a scrim.
- The shell (§6.1.1) stays the section motif; it does not replace the logo.

---

## 7. Page archetypes / layout templates

Shared template = `SkipLink → Header → main → Footer`; `main` has one `id="main"`. Pages never scroll horizontally; every section is a numbered etapa with a Waymark.

### 7.1 Home (`/`)

**Goal:** a pilgrim arriving at the doorstep — show the world, the flagship ring, and the invitation to walk on.
**Structure (desktop wireframe):**
```
┌──────────────────────────────────────────┐
│ Header (sticky, hairline)                │
├──────────────────────────────────────────┤
│ Etapa 00 · Carousel — full-bleed 16:7    │
│   photo strip (Way/craft), scrim, tagline│
│   "Ultreia — the ring of your way"       │
│   CTA: Discover the ring (gold, → /products/ultreia-ring)│
├──────────────────────────────────────────┤
│ Etapa 01 · HeroProduct — Ultreia ring    │  ← the flagship stage
│   dark band, copy left / ring photo right│
├──────────────────────────────────────────┤
│ Etapa 02 · Collections preview (light)   │
│   SectionHead + 3 ProductCards (thirds)  │
│   CTA: View all collections (ghost)      │
├──────────────────────────────────────────┤
│ Etapa 03 · The Way — story band (stone)  │
│   3:2 photo + prose "the Camino made     │
│   wearable", link → About                │
├──────────────────────────────────────────┤
│ Etapa 04 · Join the way (dark)           │
│   centered Waymark + headline + contact  │
│   CTA (gold) + Arrow                     │
├──────────────────────────────────────────┤
│ Footer (dark)                            │
└──────────────────────────────────────────┘
```
**Composes:** Header, Carousel, HeroProduct, Section/SectionHead, ProductCard, Button (gold/ghost), Arrow, Waymark, Footer.

### 7.2 Collections (`/collections`, `/collections/:categorySlug`)

**Goal:** browse every piece as stages on the road; filter by material/collection without leaving the path.
**Structure:**
```
Header
Etapa 00 · Page head (light) — Waymark "Etapa 01", title "The Collections",
  lead, hairline
Etapa 01 · Filter rail (sticky below header) — Badge chips: All / Rings /
  Bracelets / Pendants / Earrings (role=group radio)
Etapa 02 · Grid (bg.base) — 3×4 ProductCards (4:5), 2-col tablet, 1-col mobile;
  card count + category in eyebrow
Etapa 03 · End of the way (dark) — "Can't find your piece?" + contact CTA + Arrow
Footer
```
URL param drives the active chip; `/collections` = all. EmptyState when a category has no pieces. **Composes:** Section, Badge, ProductCard, Button, Arrow, EmptyState.

### 7.3 Product Detail (`/products/:productSlug`)

**Goal:** one piece, held up to the light — the reverence stage.
**Structure:**
```
Header
Etapa 00 · Breadcrumbs + back ("← Return to the road" = Arrow)
Etapa 01 · Product stage (light): 12-col split 6+6
  LEFT: Gallery (main 4:5 + 4 thumbs)
  RIGHT (sticky top): Badge (material) · name (display.xl) · price
    (label 600) · lead description · materials line (silver/azabache/
    leather swatch dots 16px, gold ring on current) ·
    Button primary "Request this piece" (→ /contact?piece=slug) ·
    note "Handmade to order · ships from Santiago" (body.xs muted)
Etapa 02 · Accordions (prose column): "Materials & care" / "The story of
  this piece" (Camino meaning, keyed) / "Authenticity" (hallmarks,
  azabache provenance, hallmark stamp macro photo)
Etapa 03 · Related pieces (stone band) — 3 ProductCards same category
Etapa 04 · Next stage (dark) — Arrow "Continue the way — view all pieces"
Footer
```
No cart, no quantity, no price-badge games. CTA always routes to Contact with `?piece=` prefill. **Composes:** Breadcrumbs, Gallery, Badge, Accordion (details/summary native elements), ProductCard, Button, Arrow, Section.

### 7.4 About (`/about-us`)

**Goal:** the family story, told as a pilgrimage — warmth and provenance.
**Structure:**
```
Header
Etapa 00 · Hero (dark, 16:7 workshop photo, title "A story with deep
  roots", lead)
Etapa 01 · Narrative (prose, light) — who we are, family, Santiago
Etapa 02 · The Way of our craft — timeline, each stop a Waymark
  01 Origins — the Camino · 02 The workshop · 03 Materials — azabache
  provenance · 04 The hands — craft photo essay (3:2 grid) · 05 Today —
  family
  Timeline: hairline vertical rule, gold milestone dots (16px), type.display.md
  titles, body.md prose
Etapa 03 · Pull quote (stone band) — Fraunces italic display.lg,
  "Ultreia pilgrims!" + attribution
Etapa 04 · Values (thirds) — 3 pillars (Heritage / Craft / Meaning)
Etapa 05 · CTA band (dark) — "Walk with us" + gold button → Contact
Footer
```
**Composes:** Section, Waymark (heavily), SectionHead, timeline pattern, pull-quote pattern, Button, Footer.

### 7.5 Contact (`/contact`)

**Goal:** start the conversation — commissions, orders, care, hello.
**Structure:**
```
Header
Etapa 00 · Page head (light) — "Write to the workshop", lead, hairline
Etapa 01 · Split (6+6): LEFT form (name / email / subject select [General,
  Commission, Care & repair] / message / submit) — RIGHT contact card
  (dark band): workshop address (Rúa do Franco, Santiago de Compostela
  — keyed), email mailto, hours, "We reply within two days" note, scallop
Etapa 02 · FAQ mini (optional, prose) — 3 details/summary items
Footer
```
`?piece=slug` prefill sets the subject to "Commission" and adds a piece-reference line to the message. Validation per §6.11; success panel replaces form. **Composes:** Form, Badge, Section, Footer.

### 7.6 Shared band tokens

| Token | Value |
|---|---|
| `layout.section.padding.desktop` | `space.9` |
| `layout.section.padding.mobile` | `space.7` |
| `layout.container.max` | 1200px |
| `layout.prose.max` | 720px |
| `layout.header.height.desktop` | 72px |
| `layout.header.height.mobile` | 64px |

### 7.7 Light and dark bands

- Sections are `Section` bands: `light` (`bg.base`), `stone` (`bg.alt`) or `dark`. A dark band (`Section variant="dark"` or the `.band-dark` class) stays dark in both themes and carries the dark semantic tokens locally.
- **A dark band always paints its own background and text color.** `.band-dark` sets `bg.base` and `text.primary` (zero specificity, so a component may override them); never rely on the page behind it or on color inherited from `<body>`, or text ends up light-on-cream or dark-on-dark in light mode.
- Rhythm: alternate light and dark; never more than two dark bands in a row, and the first band under the header follows the page's theme except the Home carousel and the flagship stage.
- The dark-vs-light balance is reviewed after the product photo shoot: dark bands suit pieces shot on dark stone; if photos stay light, the light theme gets more light bands.

---

## 8. Motion & interaction principles

### 8.1 Principles

1. **Purpose over flourish** — motion marks a change of state or the next step; it never decorates. No bounce, no spring, no parallax, no auto-advancing anything.
2. **One motion per interaction** — an element moves once (e.g. card lifts OR image zooms, not both simultaneously on the same frame).
3. **Fast in, calm out** — entrances ~400ms, hovers ~150–250ms, never more than 600ms for continuous motion (image zoom).
4. **Opacity is the safest luxury** — crossfades and fades read as "high-end"; slides/scale are used sparingly and subtly.

### 8.2 Tokens

| Token | Value |
|---|---|
| `motion.duration.fast` | 150ms |
| `motion.duration.base` | 250ms |
| `motion.duration.slow` | 400ms |
| `motion.duration.image` | 600ms |
| `motion.easing.standard` | `cubic-bezier(0.22, 0.61, 0.36, 1)` (deceleration/out — used for everything) |
| `motion.reveal.distance` | 12px rise (never more) |
| `motion.reveal.stagger` | 60ms between siblings, max 4 staggered |
| `motion.arrow.shift` | 4px (Arrow hover) |

### 8.3 Micro-interactions catalog

| Element | Behavior | Duration/easing |
|---|---|---|
| Button hover | bg color shift (+1px lift on primary/gold) | 150ms standard |
| Button active | translateY(0), no extra shadow | 150ms |
| Card hover | `translateY(-2px)` + `shadow.xs→md` | 250ms |
| Card image hover | scale 1.03 (transform on image only) | 600ms standard |
| Link hover | underline thickens + gold shift | 250ms |
| Arrow hover | chevron `translateX(4px)` | 250ms |
| Image swap (gallery) | 250ms crossfade (opacity only) | 250ms |
| Mobile menu | links fade+rise 12px, staggered 60ms | 400ms |
| Scroll reveal (`[data-reveal]`) | opacity 0→1 + translateY(12px)→0, `IntersectionObserver`, threshold 0.2, **fires once**, triggers `motion.duration.slow` | 400ms standard |
| Skeleton pulse | opacity 1→0.6→1 loop | 1.4s loop |

### 8.4 Reduced motion (mandatory)

```css
@media (prefers-reduced-motion: reduce) {
  /* FE MUST implement: */
  * { animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important; }
  [data-reveal] { opacity: 1; transform: none; }
}
```
Consequences: no scroll reveals (content visible immediately), no image zoom (scale removed, hover still lifts via color/border), no skeleton pulse (static `bg.inset`), no menu stagger (links fade in together with a single ≤150ms opacity fade — fade of an overlay is fine), carousel swipe remains (it's user-initiated). The only motion that survives reduced motion: opacity-only fades ≤150ms.

---

## 9. Accessibility baked in

| Area | Requirement | How the system satisfies it |
|---|---|---|
| Contrast | WCAG 2.2 AA text, AAA where easy | §2.4 matrix; gold never carries white text; camino never carries white text; muted tokens only for meta |
| Focus visibility | Every focusable element gets `shadow.focus` (2px bg-gap + 2px gold ring) on `:focus-visible`; never `outline: none` without replacement | Tokens `color.focus.ring` light/dark; gold.600 = 3.45:1, gold.300 = 11.85:1 |
| Keyboard | Full tab order; skip link first; carousel arrow keys; menus: Escape closes, focus returns to trigger; accordions are native `details/summary`; filter chips are `role="group"` radios | Spec'd per component (§6) |
| Touch targets | Min 44×44px for all interactive elements (buttons, chips, dots, thumbs, language trigger) | `--touch-min: 44px`, CTAs 48px+ |
| Non-color distinction | Links always underlined; selected states = icon+color+weight (never color alone); error = border+icon+message | §6.3, §6.12, §6.11 |
| Screen readers | Icons `aria-hidden`; carousel region `aria-live="polite"`; `aria-describedby` for errors; `aria-current="page"` on breadcrumbs/nav; `lang` updated on `<html>` per locale; decorative waymarks `aria-hidden` | Per component |
| Motion | `prefers-reduced-motion` honored globally | §8.4 |
| Layout | No horizontal scroll; responsive to 320px; `100dvh` for full-bleed heroes (not `100vh`); images have `width`/`height` to prevent CLS | §4, §6.7 |
| Theme | Dark theme honors `prefers-color-scheme`; no `forced-color-adjust: none` anywhere (keep form controls native enough to adapt) | §2.3 |

---

## 10. i18n considerations

- **Files:** `src/i18n/{en,es,gl,fr}/translation.json`, mirrored keys in all four; fallback `en`. Adding a key = updating all four files (repo convention, AGENTS.md).
- **Key naming groups** (see §11 inventory): `common.*`, `nav.*`, `footer.*`, `home.*`, `collections.*`, `product.*`, `product.<slug>.*` (per-product copy), `about.*`, `contact.*`.
- **Every string is a key** — visible copy, `aria-label`s, `alt` text, placeholder text, error messages, loading labels, document titles, meta descriptions.
- **Expansion:** FR ≈ EN +25%, ES +20%, GL +15%. Layouts sized for FR at every breakpoint; QA checks FR and GL at 320/375/768/1024/1440. Never `nowrap` on localized strings; buttons min-width `space.8`; nav labels one short word per locale; headlines ≤ 42 EN chars; product names ≤ 3 words (they appear in cards and breadcrumbs).
- **Plurals:** use `i18next` plural forms (`piece_one`, `piece_other`, etc. — all four locales distinguish 1 vs many).
- **Numbers & prices:** prices are `Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' })` — renders "1.250 €" (es/gl/fr) vs "€1,250" (en). Never hardcode the symbol or thousands separator.
- **Dates:** year/© via `Intl.DateTimeFormat(locale, { year: 'numeric' })`; "est." dates avoided in favor of "Since 1998" phrasing; hours formatted per locale.
- **`lang` attribute:** set on `<html>` when the locale changes; `dir="ltr"` always (all four locales LTR).
- **Fonts:** Fraunces + Public Sans with `latin-ext` subsets cover es/gl/fr punctuation (¡¿, á é í ó ú ü ñ ç à â ê ô û ë ï ö).
- **Brand names are never translated:** "Ultreia" (with the italic accent word), "Camino de Santiago", "Santiago de Compostela", "Galicia", "azabache" stay as-is in all locales.

---

## 11. Do / Don't checklist

**Do**
- Do let every section be a numbered *etapa* with a Waymark — users should always know their stage.
- Do use gold as the single precious accent; gold buttons only on dark bands; gold text only via `gold.700` (light) / `gold.300` (dark).
- Do keep photography square-cornered and matte; warm dawn/dusk light on stone, leather, linen, azabache.
- Do use hairline borders (1px) and two elevation levels; lift by exactly one level on hover.
- Do underline all inline links at rest; visible focus ring on every interactive element.
- Do keep all copy in i18n keys across all four locales; design for French expansion.
- Do route the flagship ring to its own Product Detail page with the same hero photography.
- Do make every "next step" an `Arrow` ("Continue the way") and every section change a calm 400ms reveal.
- Do respect `prefers-reduced-motion` and `prefers-color-scheme`.
- Do keep touch targets ≥ 44px and all controls keyboard-reachable.

**Don't**
- Don't put white text on gold or on camino yellow (fails contrast) — azabache text only.
- Don't use camino yellow as text on light backgrounds; use `gold.700`/`camino.700` there.
- Don't rotate or animate the scallop; don't use more than one scallop glyph per section (plus at most one watermark on a dark band); don't use the shell as a card or list icon.
- Don't make a dark band without its own background, and don't hardcode white for the watermark (`color.scallop.watermark`).
- Don't animate the camino arrow in any direction except 4px onward on hover; it is a directional sign.
- Don't use bounce/spring/parallax/autoplay anywhere — restraint is the brand.
- Don't round photos, don't add drop shadows behind images, don't use pure-white studio backgrounds.
- Don't build cart/checkout/accounts — commerce is out of scope; the CTA is "Request this piece" → Contact.
- Don't add new dependencies for motion or carousels (CSS scroll-snap + `IntersectionObserver` are enough); fonts are the only permitted new dependency.
- Don't hardcode strings, numbers, or dates; don't fix a FR overflow with font-shrink — fix the copy or the container.
- Don't use `100vh` for heroes (mobile URL bar) and don't ship images without `width`/`height` or alt text.
- Don't hide focus styles, and never rely on color alone to communicate state.

---

## 12. Frontend Engineer page inventory

The site is Astro (static, TypeScript) in `ultreia-astro/`; `CLAUDE.md` at the repo root holds the commands and conventions. This section maps the spec to the code.

### 12.1 Routes (`src/pages/[...locale]/`)

Each route is one dynamic file whose `getStaticPaths()` emits every locale; English renders at the root, the others under `/es/`, `/gl/`, `/fr/`.

| Route | Page component | Notes |
|---|---|---|
| `/` | `Home` | Carousel, HeroProduct (ring), featured pieces, story, trust, join |
| `/collections` | `Collections` | Every visible piece; colorway siblings appear as chips on their product page, not in the grid. No category routes. |
| `/products/[slug]` | `ProductDetail` | Hero slug: `ultreia-ring`. Hidden pieces have no page. |
| `/about-us` | `About` | |
| `/contact` | `Contact` | `?piece=slug` prefills the request; sending composes a `mailto:` (no backend) |
| `404` | `NotFound` | *"You've wandered off the Way"* + scallop; root `src/pages/404.astro` is the top-level `404.html` |

Also generated: `robots.txt`, `llms.txt`, the sitemap, and per-page canonical/hreflang/JSON-LD (`Layout.astro`, `src/seo/`).

### 12.2 Component inventory (`src/components/`)

| Component | Spec ref | Notes |
|---|---|---|
| `SkipLink` | §9 | First element in `Layout` |
| `Header` + `MenuOverlay` + `Wordmark` | §6.4 | Sticky, 3-zone, mobile overlay menu |
| `Footer` | §6.6 | Dark band, 3 columns, shell watermark |
| `LanguageSelector` | §6.5 | Popover, native names |
| `Scallop` | §6.1, §6.1.1 | Master shell drawing |
| `Waymark` | §6.1 | Etapa numbering per page |
| `Arrow`, `Link`, `Button` | §6.1–6.3 | |
| `Section` + `SectionHead` | §6.15, §7.7 | Bands light/stone/dark |
| `Carousel` | §6.9 | Home hero strip, scroll-snap, no autoplay |
| `HeroProduct` | §6.8 | Home flagship stage |
| `ProductCard` | §6.7 | `priority` on the first card (LCP) |
| `ProductHero` / `VariantSelector` / `ProductDetails` / `ProductStory` / `ProductGallery` / `ProductCta` | §7.3 | Composed by `ProductDetail` |
| `Home`, `Collections`, `About`, `Contact`, `NotFound`, `ProductDetail` | §7 | Page compositions |

Client behavior is small vanilla TS in `src/scripts/` (menu, carousel, language selector, reveal, contact form, footprints).

### 12.3 Product data and admin

- One folder per piece: `src/content/products/<slug>/index.json` plus its photos. The JSON holds every language: `en` carries the shared data (`order`, `hidden`, `category`, `price`, `materials`, `image`, `badge`, `variants`, `colorway`) and the English text; `es`/`gl`/`fr` hold text only and fall back to English field by field.
- `src/data/products.ts` validates every file (a bad edit fails the build) and exposes `products`, `collectionProducts`, `featuredProducts`, `productText`, `productPhoto`, `productGallery`, `formatPrice`.
- The owner edits pieces at `/admin/` (Sveltia CMS, `public/admin/`): each save is a commit. Its field list must match the schema (enforced by a test).
- Photos are optimized at build (`<Image>`, WebP `srcset`); site photography lives in `src/assets/media/`.

### 12.4 i18n

Dictionaries are `src/i18n/<locale>/translation.json`; the four files must have the same keys (`pnpm check` fails otherwise). Product text lives in the product files, not the dictionaries. Galician is a priority locale.

### 12.5 Dependencies & flags

- **Runtime dependencies:** `astro`, `@astrojs/sitemap`, and the two fontsource packages (Fraunces, Public Sans) served through Astro's Fonts API. The admin loads Sveltia CMS from its CDN, only on `/admin/`.
- **Explicitly not needed:** carousel lib (CSS `scroll-snap`), animation lib (CSS transitions + `IntersectionObserver`), icon lib (inline SVG for scallop/arrow), state lib (URL params + static data).

---

*End of spec. QA checks builds against §2.4 contrast, §8.4 reduced motion, §9 table, and §11 checklist.*
