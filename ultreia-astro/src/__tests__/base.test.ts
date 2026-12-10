import { describe, expect, it } from 'vitest';
import { siteUrl, stripBase, withBase } from '@/base';

describe('base path', () => {
  it('prefixes paths with the base, or leaves them alone at a domain root', () => {
    expect(withBase('/collections', '/ultreia')).toBe('/ultreia/collections');
    expect(withBase('/', '/ultreia')).toBe('/ultreia/');
    expect(withBase('/collections', '')).toBe('/collections');
  });

  it('strips the base from a pathname, and only a whole segment of it', () => {
    expect(stripBase('/ultreia/es/', '/ultreia')).toBe('/es/');
    expect(stripBase('/ultreia', '/ultreia')).toBe('/');
    expect(stripBase('/ultreia-ring/', '/ultreia')).toBe('/ultreia-ring/');
    expect(stripBase('/es/', '')).toBe('/es/');
  });

  it('builds absolute URLs under the base', () => {
    expect(siteUrl('/og-image.svg', 'https://example.test', '/ultreia')).toBe(
      'https://example.test/ultreia/og-image.svg',
    );
    expect(siteUrl('/', 'https://example.test', '')).toBe('https://example.test/');
  });
});
