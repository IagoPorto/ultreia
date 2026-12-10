import { describe, expect, it } from 'vitest';
import { pageUrls, productSlugFromRoute, unlocalizedRoute, withTrailingSlash } from '@/seo/urls';
import { BASE_PATH } from '@/config';

const ORIGIN = 'https://example.test';
/** The deployed site root: origin + base path. */
const SITE = `${ORIGIN}${BASE_PATH}`;

describe('unlocalizedRoute', () => {
  it('strips non-default locale prefixes and keeps the trailing slash', () => {
    expect(unlocalizedRoute('/es/collections/')).toBe('/collections/');
    expect(unlocalizedRoute('/gl/')).toBe('/');
    expect(unlocalizedRoute('/fr')).toBe('/');
    expect(unlocalizedRoute('/es/products/ultreia-ring')).toBe('/products/ultreia-ring/');
  });

  it('strips the base path first', () => {
    expect(unlocalizedRoute(`${BASE_PATH}/es/collections/`)).toBe('/collections/');
    expect(unlocalizedRoute(`${BASE_PATH}/`)).toBe('/');
  });

  it('leaves default-locale and look-alike paths untouched', () => {
    expect(unlocalizedRoute('/')).toBe('/');
    expect(unlocalizedRoute('/collections')).toBe('/collections/');
    expect(unlocalizedRoute('/escape/')).toBe('/escape/');
  });
});

describe('pageUrls', () => {
  it('builds a self-referencing canonical and one alternate per locale', () => {
    const urls = pageUrls(`${BASE_PATH}/gl/products/ultreia-ring`, ORIGIN);
    expect(urls.canonical).toBe(`${SITE}/gl/products/ultreia-ring/`);
    expect(urls.route).toBe('/products/ultreia-ring/');
    expect(urls.alternates).toEqual([
      { hreflang: 'en', href: `${SITE}/products/ultreia-ring/` },
      { hreflang: 'es', href: `${SITE}/es/products/ultreia-ring/` },
      { hreflang: 'gl', href: `${SITE}/gl/products/ultreia-ring/` },
      { hreflang: 'fr', href: `${SITE}/fr/products/ultreia-ring/` },
    ]);
    expect(urls.xDefault).toBe(`${SITE}/products/ultreia-ring/`);
  });

  it('points x-default at the root for localized home pages', () => {
    expect(pageUrls(`${BASE_PATH}/fr/`, ORIGIN).xDefault).toBe(`${SITE}/`);
  });
});

describe('helpers', () => {
  it('withTrailingSlash is idempotent', () => {
    expect(withTrailingSlash('/a')).toBe('/a/');
    expect(withTrailingSlash('/a/')).toBe('/a/');
  });

  it('productSlugFromRoute only matches product routes', () => {
    expect(productSlugFromRoute('/products/ultreia-ring/')).toBe('ultreia-ring');
    expect(productSlugFromRoute('/collections/')).toBeUndefined();
    expect(productSlugFromRoute('/products/')).toBeUndefined();
  });
});
