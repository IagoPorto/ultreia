import { describe, expect, it } from 'vitest';
import { llmsFullTxt, llmsTxt } from '@/seo/llms';
import { collectionProducts, productText, products } from '@/data/products';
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

describe('llmsFullTxt', () => {
  const text = llmsFullTxt();

  it('keeps the ordering rules and links to itself from llms.txt', () => {
    expect(text).toMatch(/no online shop/i);
    expect(llmsTxt()).toContain('/llms-full.txt');
  });

  it('describes every visible piece with its story, care and request link', () => {
    for (const product of products) {
      const { name, story, specs } = productText(product, 'en');
      expect(text).toContain(`### ${name}`);
      expect(text).toContain(story);
      expect(text).toContain(specs.care);
      expect(text).toContain(`/contact/?piece=${product.slug}`);
    }
  });
});
