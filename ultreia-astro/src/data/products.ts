/**
 * Static product data (DESIGN_SYSTEM.md §12.3, adapted to Astro).
 * Locale-neutral: display copy lives in the i18n dictionaries under `product.<slug>.name`.
 */
export type Category = 'rings' | 'bracelets' | 'pendants' | 'earrings' | 'charms' | 'cufflinks';
export type Material = 'silver' | 'leather' | 'azabache' | 'gold' | 'steel';
export type Badge = 'new' | 'bestseller' | 'limited';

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
  /** Public asset path; rendered at 4:5 */
  image: string;
  badge?: Badge;
  cardAlign?: 'left' | 'right';
  /** Optional gallery images for Etapa 04 (hidden when absent) */
  gallery?: string[];
  /** Slugs listed here are hidden from collections grids. */
  variants?: string[];
}

export const products: Product[] = [
  {
    slug: 'ultreia-ring',
    nameKey: 'ultreiaRing',
    category: 'rings',
    price: 46.9,
    materials: ['silver'],
    image: '/media/alianza-camino-foto-principal.jpg',
    badge: 'bestseller',
    gallery: ['/media/alianza-camino-parte-de-atrás.jpg', '/media/artesania4.jpg'],
  },
  {
    slug: 'camino-bracelet',
    nameKey: 'caminoBracelet',
    category: 'bracelets',
    price: 50,
    materials: ['leather', 'silver'],
    image: '/media/pulsera_camino.jpg',
  },
  {
    slug: 'azabache-pendant',
    nameKey: 'azabachePendant',
    category: 'pendants',
    price: 60,
    materials: ['leather', 'silver'],
    image: '/media/collar-camino.jpg',
    cardAlign: 'left',
  },
  {
    slug: 'botafumeiro-charm',
    nameKey: 'botafumeiroCharm',
    category: 'charms',
    price: 25,
    materials: ['silver'],
    image: '/media/charm-botafumeiro.jpg',
  },
  {
    slug: 'camino-chain-necklace',
    nameKey: 'caminoChainNecklace',
    category: 'pendants',
    price: 55,
    materials: ['silver'],
    image: '/media/collar-camino-cadena.jpg',
  },
  {
    slug: 'gold-cross-pendant',
    nameKey: 'goldCrossPendant',
    category: 'pendants',
    price: 75,
    materials: ['gold'],
    image: '/media/cruz-oro-rubis-sintetico.jpg',
  },
  {
    slug: 'shell-cufflinks',
    nameKey: 'shellCufflinks',
    category: 'cufflinks',
    price: 45,
    materials: ['silver'],
    image: '/media/gemelos-concha.jpg',
  },
  {
    slug: 'shell-drop-bracelet',
    nameKey: 'shellDropBracelet',
    category: 'bracelets',
    price: 52,
    materials: ['silver'],
    image: '/media/pulsera-cadena-colgate-concha.jpg',
  },
  {
    slug: 'shell-thread-bracelet',
    nameKey: 'shellThreadBracelet',
    category: 'bracelets',
    price: 38,
    materials: ['silver'],
    image: '/media/pulsera-concha-hilos.jpg',
  },
  {
    slug: 'cross-shell-bracelet',
    nameKey: 'crossShellBracelet',
    category: 'bracelets',
    price: 58,
    materials: ['silver', 'azabache'],
    image: '/media/pulsera-con-cruz-concha-bota-fumeiro.jpg',
  },
  {
    slug: 'leather-shell-bracelet',
    nameKey: 'leatherShellBracelet',
    category: 'bracelets',
    price: 42,
    materials: ['leather', 'silver'],
    image: '/media/pulsera-cuero-concha.jpg',
  },
  {
    slug: 'blue-rectangular-bracelet',
    nameKey: 'blueRectangularBracelet',
    category: 'bracelets',
    price: 48,
    materials: ['silver'],
    image: '/media/pulsera-rectangular-azul.jpg',
  },
  {
    slug: 'rectangular-bracelet',
    nameKey: 'rectangularBracelet',
    category: 'bracelets',
    price: 48,
    materials: ['silver'],
    image: '/media/pulsera-rectangular.jpg',
    variants: ['blue-rectangular-bracelet'],
  },
  {
    slug: 'pandora-charm-bracelet',
    nameKey: 'pandoraCharmBracelet',
    category: 'bracelets',
    price: 65,
    materials: ['silver'],
    image: '/media/pulsera-tipo-pandora-con-charms.jpg',
  },
  {
    slug: 'all-shells-bracelet',
    nameKey: 'allShellsBracelet',
    category: 'bracelets',
    price: 50,
    materials: ['silver'],
    image: '/media/pulsera-todo-conchas.jpg',
  },
  {
    slug: 'shells-azabache-bracelet',
    nameKey: 'shellsAzabacheBracelet',
    category: 'bracelets',
    price: 55,
    materials: ['silver', 'azabache'],
    image: '/media/pulsera-todo-conchas-mas-azabache.jpg',
  },
  {
    slug: 'triple-shells-bracelet',
    nameKey: 'tripleShellsBracelet',
    category: 'bracelets',
    price: 52,
    materials: ['silver'],
    image: '/media/pulsera-triple-conchas.jpg',
  },
];

/** Home preview: the flagship plus two companions (§7.1 Etapa 02: 3 cards). */
export const featuredProducts: Product[] = [products[0], products[1], products[2]];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(locale: string, price: number): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }).format(price);
}
