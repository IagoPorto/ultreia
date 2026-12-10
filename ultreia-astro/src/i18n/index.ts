import enJson from './en/translation.json';
import esJson from './es/translation.json';
import glJson from './gl/translation.json';
import frJson from './fr/translation.json';

import { defaultLocale, locales } from '@/config';
import { withBase } from '@/base';

export { defaultLocale, locales };
export type Locale = (typeof locales)[number];

export type Dictionary = typeof enJson;

// The typed assignments below are the parity check: astro check fails on any
// missing or extra key in es/gl/fr (fallback is en).
const en: Dictionary = enJson;
const es: Dictionary = esJson;
const gl: Dictionary = glJson;
const fr: Dictionary = frJson;

const dictionaries: Record<Locale, Dictionary> = { en, es, gl, fr };

export function isLocale(value: string | undefined): value is Locale {
  return (locales as readonly string[]).includes(value ?? '');
}

/** Narrow `Astro.currentLocale` (or any string) to a supported locale, falling back to the default. */
export function resolveLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}

export function getDictionary(locale: string | undefined): Dictionary {
  return dictionaries[resolveLocale(locale)];
}

/**
 * Link to a route in the given locale, base path included. `en` lives at the
 * root, every other locale gets a prefix (`/es/collections`, ...); on GitHub
 * Pages both sit under the base (`/ultreia/es/collections`).
 */
export function localizedPath(locale: Locale, path: string): string {
  return withBase(locale === defaultLocale ? path : `/${locale}${path}`);
}

/**
 * `getStaticPaths()` params for a `src/pages/[...locale]/` route: the default
 * locale renders at the root (`locale: undefined`), every other locale under
 * its prefix. Pass `includeDefault: false` to skip the root variant.
 */
export function localeParams({ includeDefault = true } = {}): { locale: Locale | undefined }[] {
  return locales
    .filter((locale) => includeDefault || locale !== defaultLocale)
    .map((locale) => ({ locale: locale === defaultLocale ? undefined : locale }));
}
