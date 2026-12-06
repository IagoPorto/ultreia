import { describe, expect, it } from 'vitest';
import type { SitemapItem } from '@astrojs/sitemap';
import { addXDefault, isIndexable } from '@/seo/sitemap';

const links = [
  { url: 'https://example.test/', lang: 'en' },
  { url: 'https://example.test/es/', lang: 'es' },
];

describe('addXDefault', () => {
  it('appends an x-default pointing at the default-locale URL', () => {
    const item = addXDefault({ url: 'https://example.test/es/', links } as SitemapItem);
    expect(item.links?.at(-1)).toEqual({ url: 'https://example.test/', lang: 'x-default' });
  });

  it('never mutates the shared links array (variants share one array)', () => {
    const shared = [...links];
    const first = addXDefault({ url: shared[0].url, links: shared } as SitemapItem);
    const second = addXDefault({ url: shared[1].url, links: shared } as SitemapItem);
    expect(shared).toHaveLength(2);
    expect(first.links?.filter((link) => link.lang === 'x-default')).toHaveLength(1);
    expect(second.links?.filter((link) => link.lang === 'x-default')).toHaveLength(1);
  });

  it('leaves single-variant and default-less groups alone', () => {
    const single = { url: 'https://example.test/', links: [links[0]] } as SitemapItem;
    expect(addXDefault(single)).toBe(single);
    const noDefault = { url: 'https://example.test/es/', links: [links[1], links[1]] } as SitemapItem;
    expect(addXDefault(noDefault)).toBe(noDefault);
  });
});

describe('isIndexable', () => {
  it('excludes 404 pages only', () => {
    expect(isIndexable('https://example.test/404/')).toBe(false);
    expect(isIndexable('https://example.test/es/404')).toBe(false);
    expect(isIndexable('https://example.test/products/404-ring/')).toBe(true);
    expect(isIndexable('https://example.test/')).toBe(true);
  });
});
