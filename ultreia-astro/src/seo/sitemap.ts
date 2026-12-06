import type { SitemapItem } from '@astrojs/sitemap';
import { defaultLocale } from '@/config';

/**
 * Sitemap `serialize` hook: adds an `x-default` alternate pointing at the
 * default-locale variant of each URL group (the sitemap integration does not
 * do this itself).
 *
 * Never mutate `item.links` in place: all locale variants of a URL share one
 * cached array, so a push would run once per variant and duplicate x-default.
 */
export function addXDefault(item: SitemapItem): SitemapItem {
  if (!item.links || item.links.length <= 1) return item;
  const fallback = item.links.find((link) => link.lang === defaultLocale);
  if (!fallback) return item;
  return { ...item, links: [...item.links, { url: fallback.url, lang: 'x-default' }] };
}

/** 404 pages are noindex, so they never belong in the sitemap. */
export function isIndexable(page: string): boolean {
  return !/\/404\/?$/.test(new URL(page).pathname);
}
