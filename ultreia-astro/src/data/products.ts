/**
 * Product data (DESIGN_SYSTEM.md §12.3, adapted to Astro).
 *
 * One folder per piece in `src/content/products/<slug>/`: `index.json` plus its
 * photos. The folder name is the slug. The file holds every language
 * (`{ en: {...}, es: {...}, gl: {...}, fr: {...} }`, Sveltia CMS's `single_file`
 * shape): `en` carries the shared data (price, materials, photos...) and the
 * English text; the other locales carry only their text and fall back to `en`
 * field by field. Every file is validated below, so a bad edit fails the build.
 */
import type { ImageMetadata } from 'astro';
import { z } from 'astro/zod';
import { defaultLocale, locales, resolveLocale, type Locale } from '@/i18n';

export const categories = ['rings', 'bracelets', 'pendants', 'earrings', 'charms', 'cufflinks'] as const;
export const materials = ['silver', 'leather', 'azabache', 'gold', 'steel'] as const;
export const badges = ['new', 'bestseller', 'limited'] as const;
/** Colorway of a product that belongs to a variant group; label lives at `product.variants.<colorway>`. */
export const colorways = ['silver', 'blue'] as const;

export type Category = (typeof categories)[number];
export type Material = (typeof materials)[number];
export type Badge = (typeof badges)[number];
export type Colorway = (typeof colorways)[number];

const text = z.string().trim().min(1);

/** CMS forms write `""` or `null` for a blank optional field: treat both as absent. */
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (value === '' || value === null ? undefined : value), schema.optional());

/** The translatable text of a piece. */
const textSchema = z.strictObject({
  name: text,
  /** Italic accent word after the name in the product page title. */
  heroAccent: text,
  story: text,
  /** Alt text of the main photo: describe what is in the picture. */
  photoAlt: text,
  specs: z.strictObject({ material: text, sizes: text, origin: text, care: text }),
  docTitle: text,
  metaDescription: text,
  /** Extra photos (Etapa 04). `image` comes from `en`; other locales only need `alt`. */
  gallery: optional(z.array(z.strictObject({ image: optional(z.string()), alt: text }))),
});

const dataSchema = z.strictObject({
  /** Position in grids; the first three visible pieces are featured on Home. */
  order: z.number(),
  /**
   * Take the piece off the site without deleting it (sold out, seasonal): no
   * product page, and left out of grids, the Contact form, sitemap, JSON-LD
   * and llms.txt. Set it back to false to bring the piece back.
   */
  hidden: z.boolean().default(false),
  category: z.enum(categories),
  /** Price in EUR (locale-formatted at render time). */
  price: z.number().positive(),
  materials: z.array(z.enum(materials)).min(1),
  /** Main photo: a file in the product's folder; rendered at 4:5 in grids. */
  image: z.string().min(1),
  badge: optional(z.enum(badges)),
  cardAlign: optional(z.enum(['left', 'right'])),
  /**
   * Sibling colorways of this (canonical) product. Slugs listed here are hidden
   * from collections grids and shown as chips on the product page. Every member
   * of a group, canonical included, needs a `colorway`.
   */
  variants: optional(z.array(z.string())),
  /** Required for every member of a variant group. */
  colorway: optional(z.enum(colorways)),
});

const translationSchema = textSchema.partial().extend({
  specs: textSchema.shape.specs.partial().optional(),
});

const entrySchema = z.strictObject({
  [defaultLocale]: dataSchema.extend(textSchema.shape),
  ...Object.fromEntries(
    locales.filter((locale) => locale !== defaultLocale).map((locale) => [locale, translationSchema.optional()]),
  ),
});

/** Every field of a product file (shared data + text), for checks against the CMS config. */
export const productFields = [...Object.keys(dataSchema.shape), ...Object.keys(textSchema.shape)];

export type ProductText = z.infer<typeof textSchema>;
type Translation = z.infer<typeof translationSchema>;

export interface Product extends z.infer<typeof dataSchema> {
  slug: string;
  /** Text per locale, as stored (non-default locales may be partial). */
  text: { [defaultLocale]: ProductText } & Partial<Record<Locale, Translation>>;
}

const entries = import.meta.glob<Record<string, unknown>>('../content/products/*/index.json', {
  eager: true,
  import: 'default',
});
const photos = import.meta.glob<{ default: ImageMetadata }>('../content/products/*/*.{jpg,jpeg,png,webp}', {
  eager: true,
});

/** Validate one `index.json`; throws with the file name and the problem. */
export function parseProduct(slug: string, raw: unknown): Product {
  const result = entrySchema.safeParse(raw);
  if (!result.success) {
    throw new Error(`Invalid src/content/products/${slug}/index.json:\n${z.prettifyError(result.error)}`);
  }
  const { [defaultLocale]: en, ...translations } = result.data as Record<string, Record<string, unknown>>;
  // `en` holds the shared data and the English text in one object: split it by key.
  const textKeys = new Set(Object.keys(textSchema.shape));
  const pick = (keep: (key: string) => boolean) => Object.fromEntries(Object.entries(en).filter(([key]) => keep(key)));
  return {
    ...(pick((key) => !textKeys.has(key)) as z.infer<typeof dataSchema>),
    slug,
    text: {
      ...(translations as Partial<Record<Locale, Translation>>),
      [defaultLocale]: pick((key) => textKeys.has(key)) as ProductText,
    },
  };
}

/** Every product, hidden ones included, in `order`. Pages should use `products`. */
export const allProducts: Product[] = Object.entries(entries)
  .map(([file, raw]) => parseProduct(file.split('/').at(-2) ?? file, raw))
  .toSorted((a, b) => a.order - b.order);

/** Products without the `hidden` flag. */
export function visibleProducts(list: Product[]): Product[] {
  return list.filter((product) => !product.hidden);
}

/** The products on the site: everything except hidden pieces. */
export const products: Product[] = visibleProducts(allProducts);

/** Products shown in collection grids: colorway siblings listed in another product's `variants` are left out. */
export function collectionProducts(list: Product[] = products): Product[] {
  const variantSlugs = new Set(list.flatMap((product) => product.variants ?? []));
  return list.filter((product) => !variantSlugs.has(product.slug));
}

/** Home preview: the first three pieces in the collection order, the flagship first (§7.1 Etapa 02: 3 cards). */
export const featuredProducts: Product[] = collectionProducts().slice(0, 3);

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

/** A piece's text in `locale`, falling back to English field by field. */
export function productText(product: Product, locale: string | undefined): ProductText {
  const en = product.text[defaultLocale];
  const local = product.text[resolveLocale(locale)] ?? {};
  const gallery = en.gallery?.map((item, index) => ({
    image: item.image,
    alt: local.gallery?.[index]?.alt ?? item.alt,
  }));
  return { ...en, ...local, specs: { ...en.specs, ...local.specs }, ...(gallery && { gallery }) };
}

/** A photo from the product's folder; fails the build on a missing file. */
export function productPhoto(product: Product, file: string): ImageMetadata {
  const photo = photos[`../content/products/${product.slug}/${file}`];
  if (!photo) throw new Error(`Missing photo "${file}" in src/content/products/${product.slug}/`);
  return photo.default;
}

/** The gallery photos with their alt text in `locale`. */
export function productGallery(product: Product, locale: string | undefined): { image: ImageMetadata; alt: string }[] {
  return (productText(product, locale).gallery ?? []).map((item) => ({
    image: productPhoto(product, item.image ?? ''),
    alt: item.alt,
  }));
}

export function formatPrice(locale: string, price: number): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }).format(price);
}
