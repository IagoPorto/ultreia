import { BASE_PATH } from '@/config';

/**
 * Prefix a root-relative path (`/collections`) with the site's base path
 * (`/ultreia/collections` on GitHub Pages, unchanged at a domain root).
 */
export function withBase(path: string, base: string = BASE_PATH): string {
  return `${base}${path}`;
}

/** Remove the base path from a pathname (`/ultreia/es/` → `/es/`); other paths are returned as they are. */
export function stripBase(pathname: string, base: string = BASE_PATH): string {
  if (!base) return pathname;
  if (pathname === base) return '/';
  return pathname.startsWith(`${base}/`) ? pathname.slice(base.length) : pathname;
}

/** Absolute URL of a root-relative path on the deployed site. */
export function siteUrl(path: string, origin: string, base: string = BASE_PATH): string {
  return new URL(withBase(path, base), origin).toString();
}
