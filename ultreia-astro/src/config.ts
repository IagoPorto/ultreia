/**
 * Site-wide configuration — the single source of truth for where the site
 * lives. Everything address-dependent (internal links, canonical, hreflang,
 * Open Graph/Twitter images, sitemap, JSON-LD, llms.txt) derives from
 * SITE_URL + BASE_PATH — never hardcode the domain or the base elsewhere.
 *
 * Today the site is served by GitHub Pages as a project site, at
 * https://iagoporto.github.io/ultreia/. To move to a real domain (e.g.
 * ultreia.gal): set SITE_URL to it, set BASE_PATH to '', and add
 * `public/CNAME` with the domain.
 *
 * NOTE: `public/og-image.svg` is a placeholder brand mark. Replace it with
 * the real 1200×630 PNG/JPEG photography before launch; the path below is
 * the only reference that needs to stay in sync.
 */
/** Origin only (scheme + host, no path, no trailing slash). */
export const SITE_URL = 'https://iagoporto.github.io';

/**
 * Path the site is served under: '/ultreia' on GitHub Pages (the repository
 * name), '' at the root of a domain. Fed to Astro's `base`; links go through
 * `withBase()` (src/base.ts) or `localizedPath()`.
 */
export const BASE_PATH = '/ultreia';

/**
 * Supported locales — the single list used by astro.config (routing and
 * sitemap) and by src/i18n. Adding a locale means adding it here plus its
 * `src/i18n/<locale>/translation.json`.
 */
export const locales = ['en', 'es', 'gl', 'fr'] as const;
export const defaultLocale = 'en';

/** The workshop's public email address; enquiries from the Contact page are addressed here. */
export const CONTACT_EMAIL = 'hello@ultreia.gal';

/**
 * The workshop's WhatsApp number in international format (e.g. '+34 600 000 000').
 * Leave empty to hide every WhatsApp button; set it to show them on product
 * pages and the Contact page.
 */
export const WHATSAPP_NUMBER = '';
