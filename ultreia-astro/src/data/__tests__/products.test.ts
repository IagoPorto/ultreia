import { describe, expect, it } from 'vitest';
import {
  allProducts,
  badges,
  collectionProducts,
  categories,
  colorways,
  featuredProducts,
  formatPrice,
  getProduct,
  materials,
  parseProduct,
  productGallery,
  productPhoto,
  productText,
  products,
  visibleProducts,
  type Product,
} from '@/data/products';
import en from '@/i18n/en/translation.json';

const englishText = {
  name: 'Ring',
  heroAccent: 'onward',
  story: 'A story.',
  photoAlt: 'A ring.',
  specs: { material: 'Silver', sizes: 'All', origin: 'Santiago', care: 'Polish.' },
  docTitle: 'Ring | Ultreia',
  metaDescription: 'A ring.',
};

/** A minimal product fixture. */
const piece = (slug: string, extra: Partial<Product> = {}): Product => ({
  slug,
  order: 1,
  hidden: false,
  category: 'rings',
  price: 1,
  materials: ['silver'],
  image: 'x.jpg',
  text: { en: englishText },
  ...extra,
});

/** A valid raw `index.json` with English only. */
const rawEntry = () => ({
  en: { order: 1, category: 'rings', price: 10, materials: ['silver'], image: 'x.jpg', ...englishText },
});

describe('product data', () => {
  it('has unique slugs, valid category/material/badge and positive prices', () => {
    const slugs = new Set<string>();
    for (const product of allProducts) {
      expect(slugs.has(product.slug)).toBe(false);
      slugs.add(product.slug);

      expect(categories).toContain(product.category);
      expect(product.price).toBeGreaterThan(0);
      for (const material of product.materials) expect(materials).toContain(material);
      expect([undefined, ...badges]).toContain(product.badge);
    }
    expect(slugs.size).toBe(allProducts.length);
  });

  it('keeps the product files in order, the flagship first', () => {
    expect(allProducts[0].slug).toBe('ultreia-ring');
    const orders = allProducts.map((product) => product.order);
    expect(orders).toEqual(orders.toSorted((a, b) => a - b));
  });

  it('features the flagship ring on Home and no duplicates', () => {
    expect(featuredProducts.map((p) => p.slug)).toContain('ultreia-ring');
    expect(new Set(featuredProducts.map((p) => p.slug)).size).toBe(featuredProducts.length);
  });

  it('resolves products by slug and finds every photo in the product folder', () => {
    for (const product of products) expect(getProduct(product.slug)).toBe(product);
    for (const product of allProducts) {
      expect(productPhoto(product, product.image)).toBeTruthy();
      expect(productGallery(product, 'gl')).toHaveLength(product.text.en.gallery?.length ?? 0);
    }
    expect(getProduct('does-not-exist')).toBeUndefined();
    expect(() => productPhoto(allProducts[0], 'missing.jpg')).toThrow(/Missing photo/);
  });

  it('falls back to English field by field', () => {
    const product = piece('ring', {
      text: {
        en: { ...englishText, gallery: [{ image: 'a.jpg', alt: 'Back' }] },
        es: { name: 'Anillo', specs: { care: 'Pulir.' }, gallery: [{ alt: 'Trasera' }] },
      },
    });
    const es = productText(product, 'es');
    expect(es.name).toBe('Anillo');
    expect(es.story).toBe('A story.');
    expect(es.specs).toEqual({ ...englishText.specs, care: 'Pulir.' });
    expect(es.gallery).toEqual([{ image: 'a.jpg', alt: 'Trasera' }]);
    expect(productText(product, 'fr').name).toBe('Ring');
  });

  describe('validation', () => {
    it('accepts a valid file and defaults hidden to false', () => {
      const product = parseProduct('ring', rawEntry());
      expect(product).toMatchObject({ slug: 'ring', hidden: false, price: 10 });
      expect(product.text.en.name).toBe('Ring');
    });

    it('treats blank optional fields from the CMS as absent', () => {
      const entry = rawEntry();
      Object.assign(entry.en, { badge: '', colorway: null, cardAlign: '' });
      const product = parseProduct('ring', entry);
      expect(product.badge).toBeUndefined();
      expect(product.colorway).toBeUndefined();
    });

    it('rejects a missing price, an unknown material, empty text and unknown keys', () => {
      const cases = [
        (entry: ReturnType<typeof rawEntry>) => Reflect.deleteProperty(entry.en, 'price'),
        (entry: ReturnType<typeof rawEntry>) => Object.assign(entry.en, { materials: ['plastic'] }),
        (entry: ReturnType<typeof rawEntry>) => Object.assign(entry.en, { name: ' ' }),
        (entry: ReturnType<typeof rawEntry>) => Object.assign(entry.en, { prize: 3 }),
        (entry: ReturnType<typeof rawEntry>) => Object.assign(entry, { de: { name: 'Ring' } }),
      ];
      for (const breakEntry of cases) {
        const entry = rawEntry();
        breakEntry(entry);
        expect(() => parseProduct('ring', entry)).toThrow(/Invalid src\/content\/products\/ring\/index.json/);
      }
    });
  });

  it('formats prices as EUR per locale', () => {
    expect(formatPrice('en', 320)).toBe('€320.00');
    expect(formatPrice('es', 320)).toContain('€');
    expect(formatPrice('fr', 145)).toContain('145');
  });

  describe('variant groups', () => {
    const slugs = new Set(allProducts.map((product) => product.slug));
    const groups = allProducts.filter((product) => product.variants?.length);

    it('only reference existing products, never themselves', () => {
      for (const { slug, variants = [] } of groups) {
        for (const variant of variants) {
          expect(slugs, `${slug} → ${variant}`).toContain(variant);
          expect(variant).not.toBe(slug);
        }
      }
    });

    it('give each variant a single canonical owner, which is not itself a variant', () => {
      const owned = groups.flatMap(({ variants = [] }) => variants);
      expect(new Set(owned).size).toBe(owned.length);
      for (const { slug } of groups) expect(owned).not.toContain(slug);
    });

    it('give every group member a distinct, translated colorway', () => {
      for (const { slug, variants = [] } of groups) {
        const members = [slug, ...variants].map((member) => getProduct(member)!);
        const names = members.map((member) => member.colorway);
        for (const name of names) {
          expect(colorways, `${slug} group`).toContain(name);
          expect(en.product.variants[name!]).toBeTruthy();
        }
        expect(new Set(names).size).toBe(names.length);
      }
    });
  });

  describe('hidden products', () => {
    it('are left out of the site products', () => {
      expect(products).toEqual(allProducts.filter((product) => !product.hidden));
      const list = [piece('a'), piece('b', { hidden: true }), piece('c')];
      expect(visibleProducts(list).map((product) => product.slug)).toEqual(['a', 'c']);
    });

    it('cannot be resolved by slug', () => {
      for (const product of allProducts.filter((p) => p.hidden)) {
        expect(getProduct(product.slug)).toBeUndefined();
      }
    });

    it('let a sibling colorway stand alone when its canonical product is hidden', () => {
      const list = visibleProducts([piece('silver', { variants: ['blue'], hidden: true }), piece('blue')]);
      expect(collectionProducts(list).map((product) => product.slug)).toEqual(['blue']);
    });
  });
});
