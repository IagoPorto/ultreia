import { CONTACT_EMAIL, SITE_URL } from '@/config';
import { siteUrl } from '@/base';
import { collectionProducts, formatPrice, productText, products } from '@/data/products';
import { getDictionary, locales } from '@/i18n';

/**
 * `/llms.txt` (https://llmstxt.org): a plain-markdown summary for AI agents —
 * what Ultreia is, how ordering works (no checkout: request via Contact), and
 * the catalogue with prices and links. Built from the same data as the site.
 */
const url = (path: string) => siteUrl(path, SITE_URL);

export function llmsTxt(): string {
  const t = getDictionary('en');
  const pieces = collectionProducts().map((product) => {
    const name = productText(product, 'en').name;
    const materials = product.materials.map((material) => t.common.materials[material]).join(', ');
    return `- [${name}](${url(`/products/${product.slug}/`)}): ${formatPrice('en', product.price)} · ${materials} · request: ${url(`/contact/?piece=${product.slug}`)}`;
  });

  return `# Ultreia

> ${t.common.metaDescription.home}

Ultreia is a small family jewelry workshop in Santiago de Compostela (Galicia, Spain). Every piece is handmade to order in sterling silver, leather and azabache (jet).

## How to order

- There is no online shop, cart or checkout. Pieces are made to order on request.
- To request a piece, open its request link below (the Contact page with the piece pre-filled), or email ${CONTACT_EMAIL} naming the piece.
- The Contact page composes an email in the visitor's own mail app; nothing is submitted to this site.
- Prices are in EUR. The workshop ships worldwide.

## Pages

- [Home](${url('/')})
- [Collections](${url('/collections/')}): every piece
- [About](${url('/about-us/')}): the family workshop and its craft
- [Contact](${url('/contact/')}): request a piece, commissions, care & repair

Languages: ${locales.join(', ')}. English is at the root; other languages are prefixed (e.g. ${url('/gl/collections/')}).

## Pieces

${pieces.join('\n')}

## Optional

- [Full catalogue](${url('/llms-full.txt')}): every piece with its story, materials, sizes, origin, care and colorways
`;
}

/**
 * `/llms-full.txt`: the whole catalogue in one markdown file (story, specs,
 * colorways), so an agent can answer questions about a piece without crawling
 * every product page.
 */
export function llmsFullTxt(): string {
  const t = getDictionary('en');
  const pieces = products.map((product) => {
    const text = productText(product, 'en');
    const materials = product.materials.map((material) => t.common.materials[material]).join(', ');
    const colorways = product.variants?.length
      ? `- Other colorways: ${product.variants.map((slug) => url(`/products/${slug}/`)).join(', ')}\n`
      : '';
    return `### ${text.name}

- Page: ${url(`/products/${product.slug}/`)}
- Request this piece: ${url(`/contact/?piece=${product.slug}`)}
- Price: ${formatPrice('en', product.price)} (made to order)
- Category: ${product.category}
- Materials: ${materials}
${product.colorway ? `- Colorway: ${t.product.variants[product.colorway]}\n` : ''}${colorways}- Material details: ${text.specs.material}
- Sizes: ${text.specs.sizes}
- Origin: ${text.specs.origin}
- Care: ${text.specs.care}

${text.story}`;
  });

  return `${llmsTxt().split('\n## Pieces')[0]}
## Pieces

${pieces.join('\n\n')}
`;
}
