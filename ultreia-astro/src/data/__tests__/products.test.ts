import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  badges,
  categories,
  colorways,
  featuredProducts,
  formatPrice,
  getProduct,
  materials,
  products,
} from '@/data/products';
import en from '@/i18n/en/translation.json';

describe('product data', () => {
  it('has unique slugs, valid category/material/badge and positive prices', () => {
    const slugs = new Set<string>();
    for (const product of products) {
      expect(slugs.has(product.slug)).toBe(false);
      slugs.add(product.slug);

      expect(categories).toContain(product.category);
      expect(product.price).toBeGreaterThan(0);
      for (const material of product.materials) expect(materials).toContain(material);
      expect([undefined, ...badges]).toContain(product.badge);
    }
    expect(slugs.size).toBe(products.length);
  });

  it('has a localized name key in every product entry', () => {
    for (const product of products) {
      expect(en.product[product.nameKey].name).toBeTruthy();
    }
  });

  it('features the flagship ring on Home and no duplicates', () => {
    expect(featuredProducts.map((p) => p.slug)).toContain('ultreia-ring');
    expect(new Set(featuredProducts.map((p) => p.slug)).size).toBe(featuredProducts.length);
  });

  it('resolves products by slug and image assets exist in public/', () => {
    for (const product of products) {
      expect(getProduct(product.slug)).toBe(product);
      for (const file of [product.image, ...(product.gallery ?? []).map((entry) => entry.file)]) {
        expect(existsSync(resolve('src/assets/media', file)), file).toBe(true);
      }
    }
    expect(getProduct('does-not-exist')).toBeUndefined();
  });

  it('formats prices as EUR per locale', () => {
    expect(formatPrice('en', 320)).toBe('€320.00');
    expect(formatPrice('es', 320)).toContain('€');
    expect(formatPrice('fr', 145)).toContain('145');
  });

  describe('variant groups', () => {
    const slugs = new Set(products.map((product) => product.slug));
    const groups = products.filter((product) => product.variants?.length);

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
});
