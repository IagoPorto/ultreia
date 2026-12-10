import { describe, expect, it } from 'vitest';
import en from '@/i18n/en/translation.json';
import es from '@/i18n/es/translation.json';
import gl from '@/i18n/gl/translation.json';
import fr from '@/i18n/fr/translation.json';
import { getDictionary, isLocale, localeParams, localizedPath, resolveLocale } from '@/i18n/index';
import { BASE_PATH } from '@/config';

/** Collect the set of dot-separated leaf paths in a nested dictionary. */
function keyPaths(value: object, prefix = ''): Set<string> {
  const paths = new Set<string>();
  for (const [key, entry] of Object.entries(value)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (entry !== null && typeof entry === 'object') {
      keyPaths(entry, path).forEach((nested) => paths.add(nested));
    } else {
      paths.add(path);
    }
  }
  return paths;
}

describe('i18n parity', () => {
  const dictionaries = { en, es, gl, fr };

  it('es, gl and fr have exactly the same keys as en (no missing, no extra)', () => {
    const enPaths = keyPaths(en);
    for (const [locale, dictionary] of Object.entries(dictionaries)) {
      if (locale === 'en') continue;
      const paths = keyPaths(dictionary);
      expect([...paths].toSorted(), `${locale} missing keys`).toEqual([...enPaths].toSorted());
    }
  });

  it('falls back to en for unknown locales', () => {
    expect(getDictionary('xx')).toBe(en);
    expect(getDictionary(undefined)).toBe(en);
  });

  it('localizedPath prefixes every locale but en, under the base path', () => {
    expect(localizedPath('en', '/collections')).toBe(`${BASE_PATH}/collections`);
    expect(localizedPath('es', '/collections')).toBe(`${BASE_PATH}/es/collections`);
    expect(localizedPath('gl', '/')).toBe(`${BASE_PATH}/gl/`);
    expect(localizedPath('fr', '/')).toBe(`${BASE_PATH}/fr/`);
  });

  it('recognizes the four configured locales', () => {
    for (const locale of ['en', 'es', 'gl', 'fr']) expect(isLocale(locale)).toBe(true);
    expect(isLocale('de')).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });
});

describe('locale helpers', () => {
  it('resolveLocale narrows known locales and falls back to en', () => {
    expect(resolveLocale('gl')).toBe('gl');
    expect(resolveLocale('de')).toBe('en');
    expect(resolveLocale(undefined)).toBe('en');
  });

  it('localeParams puts the default locale at the root', () => {
    expect(localeParams()).toEqual([{ locale: undefined }, { locale: 'es' }, { locale: 'gl' }, { locale: 'fr' }]);
    expect(localeParams({ includeDefault: false })).toEqual([{ locale: 'es' }, { locale: 'gl' }, { locale: 'fr' }]);
  });
});
