import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { getProduct, products, formatPrice, featuredProducts } from '../products';
import en from '../../i18n/en/translation.json';

const categories = ['rings', 'bracelets', 'pendants', 'earrings', 'charms', 'cufflinks'];
const materials = ['silver', 'leather', 'azabache', 'gold', 'steel'];
const badges = ['new', 'bestseller', 'limited'];

describe('product data', () => {
  it('has unique slugs, valid category/material/badge and positive prices', () => {
    const slugs = new Set<string>();
    for (const product of products) {
      expect(slugs.has(product.slug)).toBe(false);
      slugs.add(product.slug);

      expect(categories).toContain(product.category);
      expect(product.price).toBeGreaterThan(0);
      for (const material of product.materials) expect(materials).toContain(material);
      if (product.badge) expect(badges).toContain(product.badge);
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
      expect(existsSync(resolve('public', product.image.slice(1)))).toBe(true);
    }
    expect(getProduct('does-not-exist')).toBeUndefined();
  });

  it('formats prices as EUR per locale', () => {
    expect(formatPrice('en', 320)).toBe('€320.00');
    expect(formatPrice('es', 320)).toContain('€');
    expect(formatPrice('fr', 145)).toContain('145');
  });
});
