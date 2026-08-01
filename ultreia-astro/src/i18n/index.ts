import enJson from './en/translation.json';
import esJson from './es/translation.json';
import glJson from './gl/translation.json';
import frJson from './fr/translation.json';

export const locales = ['en', 'es', 'gl', 'fr'] as const;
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
  return value === 'en' || value === 'es' || value === 'gl' || value === 'fr';
}

export function getDictionary(locale: string | undefined): Dictionary {
  return isLocale(locale) ? dictionaries[locale] : en;
}

/**
 * Localize a route path for the given locale. `en` lives at the root,
 * every other locale gets a prefix (`/es/collections`, ...).
 */
export function localizedPath(locale: Locale, path: string): string {
  return locale === 'en' ? path : `/${locale}${path}`;
}

/** Native-name label for a locale (labels come from the dict, not hardcoded). */
export function localeLabel(dictionary: Dictionary, locale: Locale): string {
  return dictionary.languages[locale];
}
