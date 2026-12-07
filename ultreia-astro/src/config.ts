/**
 * Site-wide configuration — the single source of truth for the production
 * domain. Change SITE_URL here when the real production domain is known
 * (currently `ultreia.gal`, matching the footer email hello@ultreia.gal).
 * Everything domain-dependent (canonical, hreflang, Open Graph/Twitter
 * images, sitemap, JSON-LD) derives from it — never hardcode the domain
 * elsewhere.
 *
 * NOTE: `public/og-image.svg` is a placeholder brand mark. Replace it with
 * the real 1200×630 PNG/JPEG photography before launch; the path below is
 * the only reference that needs to stay in sync.
 */
export const SITE_URL = 'https://ultreia.gal';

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
