import type { APIRoute } from 'astro';
import { withBase } from '@/base';
import { getDictionary } from '@/i18n';

/**
 * Web app manifest: the name, colors and icons Android/Chrome use when the site
 * is added to the home screen. Generated so the paths follow the base path.
 * Colors are `azabache.900` (tokens.css); icons come from `pnpm icons`.
 */
export const GET: APIRoute = () => {
  const t = getDictionary('en');
  const manifest = {
    name: 'Ultreia',
    short_name: 'Ultreia',
    description: t.common.metaDescription.home,
    start_url: withBase('/'),
    scope: withBase('/'),
    display: 'browser',
    background_color: '#17120e',
    theme_color: '#17120e',
    icons: [
      { src: withBase('/icon-192.png'), sizes: '192x192', type: 'image/png' },
      { src: withBase('/icon-512.png'), sizes: '512x512', type: 'image/png' },
      { src: withBase('/icon-maskable-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
  });
};
