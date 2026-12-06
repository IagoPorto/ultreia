/**
 * Static product data (DESIGN_SYSTEM.md §12.3, adapted to Astro).
 * Locale-neutral: display copy lives in the i18n dictionaries under `product.<slug>.name`.
 */
import type { Dictionary } from '@/i18n';

/** Key of an alt text in the `media.*` dictionary group. */
export type MediaAltKey = keyof Dictionary['media'];

export const categories = ['rings', 'bracelets', 'pendants', 'earrings', 'charms', 'cufflinks'] as const;
export const materials = ['silver', 'leather', 'azabache', 'gold', 'steel'] as const;
export const badges = ['new', 'bestseller', 'limited'] as const;
/** Colorway of a product that belongs to a variant group; label lives at `product.variants.<colorway>`. */
export const colorways = ['silver', 'blue'] as const;

export type Category = (typeof categories)[number];
export type Material = (typeof materials)[number];
export type Badge = (typeof badges)[number];
export type Colorway = (typeof colorways)[number];

/** Key into `product.<nameKey>.name` in the i18n dictionaries (§12.4). */
export type ProductNameKey =
  | 'ultreiaRing'
  | 'caminoBracelet'
  | 'azabachePendant'
  | 'botafumeiroCharm'
  | 'caminoChainNecklace'
  | 'goldCrossPendant'
  | 'shellCufflinks'
  | 'shellDropBracelet'
  | 'shellThreadBracelet'
  | 'crossShellBracelet'
  | 'leatherShellBracelet'
  | 'blueRectangularBracelet'
  | 'rectangularBracelet'
  | 'pandoraCharmBracelet'
  | 'allShellsBracelet'
  | 'shellsAzabacheBracelet'
  | 'tripleShellsBracelet';

export interface Product {
  slug: string;
  nameKey: ProductNameKey;
  category: Category;
  /** Price in EUR (number, locale-formatted at render time) */
  price: number;
  materials: Material[];
  /** File name in `src/assets/media/` (see `media()`); rendered at 4:5 */
  image: string;
  badge?: Badge;
  cardAlign?: 'left' | 'right';
  /** Optional gallery images for Etapa 04 (hidden when absent): a file in `src/assets/media/` and its alt text key under `media.*`. */
  gallery?: { file: string; alt: MediaAltKey }[];
  /**
   * Sibling colorways of this (canonical) product. Slugs listed here are hidden
   * from collections grids and shown as chips on the product page. Every member
   * of a group, canonical included, needs a `colorway`.
   */
  variants?: string[];
  /** Required for every member of a variant group. */
  colorway?: Colorway;
  /**
   * Take the piece off the site without deleting it (sold out, seasonal): no
   * product page, and left out of grids, the Contact form, sitemap, JSON-LD
   * and llms.txt. Remove the flag to bring it back.
   */
  hidden?: boolean;
}

/** Every product, hidden ones included. Pages should use `products`. */
export const allProducts: Product[] = [
  {
    slug: 'ultreia-ring',
    nameKey: 'ultreiaRing',
    category: 'rings',
    price: 46.9,
    materials: ['silver'],
    image: 'alianza-camino-foto-principal.jpg',
    badge: 'bestseller',
    gallery: [
      { file: 'alianza-camino-parte-de-atras.jpg', alt: 'ringBack' },
      { file: 'artesania4.jpg', alt: 'workshopPolishing' },
    ],
  },
  {
    slug: 'camino-bracelet',
    nameKey: 'caminoBracelet',
    category: 'bracelets',
    price: 50,
    materials: ['leather', 'silver'],
    image: 'pulsera_camino.jpg',
  },
  {
    slug: 'azabache-pendant',
    nameKey: 'azabachePendant',
    category: 'pendants',
    price: 60,
    materials: ['leather', 'silver'],
    image: 'collar-camino.jpg',
    cardAlign: 'left',
  },
  {
    slug: 'botafumeiro-charm',
    nameKey: 'botafumeiroCharm',
    category: 'charms',
    price: 25,
    materials: ['silver'],
    image: 'charm-botafumeiro.jpg',
  },
  {
    slug: 'camino-chain-necklace',
    nameKey: 'caminoChainNecklace',
    category: 'pendants',
    price: 55,
    materials: ['silver'],
    image: 'collar-camino-cadena.jpg',
  },
  {
    slug: 'gold-cross-pendant',
    nameKey: 'goldCrossPendant',
    category: 'pendants',
    price: 75,
    materials: ['gold'],
    image: 'cruz-oro-rubis-sintetico.jpg',
  },
  {
    slug: 'shell-cufflinks',
    nameKey: 'shellCufflinks',
    category: 'cufflinks',
    price: 45,
    materials: ['silver'],
    image: 'gemelos-concha.jpg',
  },
  {
    slug: 'shell-drop-bracelet',
    nameKey: 'shellDropBracelet',
    category: 'bracelets',
    price: 52,
    materials: ['silver'],
    image: 'pulsera-cadena-colgate-concha.jpg',
  },
  {
    slug: 'shell-thread-bracelet',
    nameKey: 'shellThreadBracelet',
    category: 'bracelets',
    price: 38,
    materials: ['silver'],
    image: 'pulsera-concha-hilos.jpg',
  },
  {
    slug: 'cross-shell-bracelet',
    nameKey: 'crossShellBracelet',
    category: 'bracelets',
    price: 58,
    materials: ['silver', 'azabache'],
    image: 'pulsera-con-cruz-concha-bota-fumeiro.jpg',
  },
  {
    slug: 'leather-shell-bracelet',
    nameKey: 'leatherShellBracelet',
    category: 'bracelets',
    price: 42,
    materials: ['leather', 'silver'],
    image: 'pulsera-cuero-concha.jpg',
  },
  {
    slug: 'blue-rectangular-bracelet',
    nameKey: 'blueRectangularBracelet',
    category: 'bracelets',
    price: 48,
    materials: ['silver'],
    image: 'pulsera-rectangular-azul.jpg',
    colorway: 'blue',
  },
  {
    slug: 'rectangular-bracelet',
    nameKey: 'rectangularBracelet',
    category: 'bracelets',
    price: 48,
    materials: ['silver'],
    image: 'pulsera-rectangular.jpg',
    variants: ['blue-rectangular-bracelet'],
    colorway: 'silver',
  },
  {
    slug: 'pandora-charm-bracelet',
    nameKey: 'pandoraCharmBracelet',
    category: 'bracelets',
    price: 65,
    materials: ['silver'],
    image: 'pulsera-tipo-pandora-con-charms.jpg',
  },
  {
    slug: 'all-shells-bracelet',
    nameKey: 'allShellsBracelet',
    category: 'bracelets',
    price: 50,
    materials: ['silver'],
    image: 'pulsera-todo-conchas.jpg',
  },
  {
    slug: 'shells-azabache-bracelet',
    nameKey: 'shellsAzabacheBracelet',
    category: 'bracelets',
    price: 55,
    materials: ['silver', 'azabache'],
    image: 'pulsera-todo-conchas-mas-azabache.jpg',
  },
  {
    slug: 'triple-shells-bracelet',
    nameKey: 'tripleShellsBracelet',
    category: 'bracelets',
    price: 52,
    materials: ['silver'],
    image: 'pulsera-triple-conchas.jpg',
  },
];

/** Products without the `hidden` flag. */
export function visibleProducts(list: Product[]): Product[] {
  return list.filter((product) => !product.hidden);
}

/** The products on the site: everything except hidden pieces. */
export const products: Product[] = visibleProducts(allProducts);

/** Products shown in collection grids: colorway siblings listed in another product's `variants` are left out. */
export function collectionProducts(list: Product[] = products): Product[] {
  const variantSlugs = new Set(list.flatMap((product) => product.variants ?? []));
  return list.filter((product) => !variantSlugs.has(product.slug));
}

/** Home preview: the first three pieces in the collection order, the flagship first (§7.1 Etapa 02: 3 cards). */
export const featuredProducts: Product[] = collectionProducts().slice(0, 3);

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(locale: string, price: number): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }).format(price);
}
