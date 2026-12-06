import { defaultLocale, locales, localizedPath, type Locale } from '@/i18n';

/** Ensure a pathname ends with `/` (Astro's directory-style URLs). */
export function withTrailingSlash(pathname: string): string {
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

/**
 * Strip the locale prefix from a pathname to get the unlocalized route
 * (`/es/collections/` → `/collections/`, `/gl/` → `/`). Keeps the trailing slash.
 */
export function unlocalizedRoute(pathname: string): string {
  const path = withTrailingSlash(pathname);
  for (const locale of locales) {
    if (locale !== defaultLocale && path.startsWith(`/${locale}/`)) return path.slice(locale.length + 1);
  }
  return path;
}

export interface PageUrls {
  /** Self-referencing canonical, locale prefix included. */
  canonical: string;
  /** The route without its locale prefix, e.g. `/products/ultreia-ring/`. */
  route: string;
  /** One `hreflang` alternate per locale. */
  alternates: { hreflang: Locale; href: string }[];
  /** `x-default` alternate, pointing at the default-locale variant. */
  xDefault: string;
}

/** Canonical and hreflang URLs for a page. Everything derives from `siteUrl`. */
export function pageUrls(pathname: string, siteUrl: string): PageUrls {
  const route = unlocalizedRoute(pathname);
  return {
    canonical: new URL(withTrailingSlash(pathname), siteUrl).toString(),
    route,
    alternates: locales.map((locale) => ({
      hreflang: locale,
      href: new URL(localizedPath(locale, route), siteUrl).toString(),
    })),
    xDefault: new URL(localizedPath(defaultLocale, route), siteUrl).toString(),
  };
}

/** Product slug for a `/products/<slug>/` route, or `undefined` for any other route. */
export function productSlugFromRoute(route: string): string | undefined {
  return route.match(/^\/products\/([^/]+)\/?$/)?.[1];
}
