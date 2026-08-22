// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/config.ts';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  prefetch: true,
  i18n: {
    locales: ['en', 'es', 'gl', 'fr'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      // 404 pages are noindex — never list them in the sitemap.
      filter: (page) => !/\/404\/?$/.test(new URL(page).pathname),
      // Per-locale alternates + x-default (the sitemap integration does not
      // read the astro.config i18n block on its own).
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', es: 'es', gl: 'gl', fr: 'fr' },
      },
      serialize: (item) => {
        // Point x-default at the English variant of each URL group. Never
        // mutate item.links in place: all locale variants share one cached
        // array, so a push would run once per variant and duplicate x-default.
        if (!item.links || item.links.length <= 1) return item;
        const english = item.links.find((link) => link.lang === 'en');
        if (!english) return item; // every URL group includes the en variant; safe to skip otherwise
        return { ...item, links: [...item.links, { url: english.url, lang: 'x-default' }] };
      },
    }),
  ],
});
