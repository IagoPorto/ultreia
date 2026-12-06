// robots.txt served from SITE_URL (single source) instead of a static
// public/ file so the domain never appears hardcoded outside src/config.ts.
import type { APIRoute } from 'astro';
import { SITE_URL } from '@/config';

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${SITE_URL}/sitemap-index.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
