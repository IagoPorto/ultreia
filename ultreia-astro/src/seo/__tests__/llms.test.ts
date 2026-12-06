import { describe, expect, it } from 'vitest';
import { llmsTxt } from '@/seo/llms';
import { collectionProducts } from '@/data/products';
import { CONTACT_EMAIL } from '@/config';

describe('llmsTxt', () => {
  const text = llmsTxt();

  it('says plainly that there is no checkout and how to request a piece', () => {
    expect(text).toMatch(/no online shop/i);
    expect(text).toContain(CONTACT_EMAIL);
  });

  it('lists every collection piece with a product link and a pre-filled request link', () => {
    for (const product of collectionProducts()) {
      expect(text).toContain(`/products/${product.slug}/`);
      expect(text).toContain(`/contact/?piece=${product.slug}`);
    }
  });
});
