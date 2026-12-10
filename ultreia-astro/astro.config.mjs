// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { BASE_PATH, SITE_URL, defaultLocale, locales } from './src/config.ts';
import { addXDefault, isIndexable } from './src/seo/sitemap.ts';

// Unicode ranges of the fontsource `latin` / `latin-ext` subsets. Galician,
// Spanish and French only need `latin`; `latin-ext` downloads on demand.
/** @type {[string]} */
const LATIN = [
  'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
];
/** @type {[string]} */
const LATIN_EXT = [
  'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF',
];

/**
 * The two @font-face rules (latin + latin-ext) of one weight/style, self-hosted
 * from the fontsource package files.
 * @param {(subset: 'latin' | 'latin-ext') => string} file
 * @typedef {{ weight: string | number; style: 'normal' | 'italic' }} Face
 * @typedef {Face & { src: [string]; unicodeRange: [string] }} Variant
 * @param {Face} face
 * @returns {[Variant, Variant]}
 */
const subsets = (file, face) => [
  { ...face, src: [file('latin')], unicodeRange: LATIN },
  { ...face, src: [file('latin-ext')], unicodeRange: LATIN_EXT },
];

/** @param {'normal' | 'italic'} style */
const fraunces = (style) =>
  subsets((subset) => `@fontsource-variable/fraunces/files/fraunces-${subset}-opsz-${style}.woff2`, {
    weight: '100 900',
    style,
  });

/** @param {400 | 500 | 600} weight */
const publicSans = (weight) =>
  subsets((subset) => `@fontsource/public-sans/files/public-sans-${subset}-${weight}-normal.woff2`, {
    weight,
    style: 'normal',
  });

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  // GitHub Pages serves the site under /<repository>/ (see src/config.ts).
  base: BASE_PATH || undefined,
  prefetch: true,
  // Built-in Fonts API: self-hosted files from the fontsource packages, with
  // metric-matched fallbacks so the swap to the web font does not shift layout.
  // No preload: the LCP on every page is a photo, and preloading would also
  // fetch the latin-ext files (local fonts cannot be filtered by subset).
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Fraunces',
      cssVariable: '--font-fraunces',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [...fraunces('normal'), ...fraunces('italic')],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Public Sans',
      cssVariable: '--font-public-sans',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [...publicSans(400), ...publicSans(500), ...publicSans(600)],
      },
    },
  ],
  i18n: {
    locales: [...locales],
    defaultLocale,
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      filter: isIndexable,
      // Per-locale alternates (the sitemap integration does not read the i18n block above on its own).
      i18n: {
        defaultLocale,
        locales: Object.fromEntries(locales.map((locale) => [locale, locale])),
      },
      serialize: addXDefault,
    }),
  ],
});
