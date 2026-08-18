/**
 * Static product data (DESIGN_SYSTEM.md §12.3, adapted to Astro).
 * Locale-neutral: display copy lives in the i18n dictionaries under `product.<slug>.name`.
 */
export type Category = 'rings' | 'bracelets' | 'pendants' | 'earrings';
export type Material = 'silver' | 'leather' | 'azabache' | 'gold' | 'steel';
export type Badge = 'new' | 'bestseller' | 'limited';

/** Key into `product.<nameKey>.name` in the i18n dictionaries (§12.4). */
export type ProductNameKey = 'ultreiaRing' | 'caminoBracelet' | 'azabachePendant';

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
];

/** Home preview: the flagship plus two companions (§7.1 Etapa 02: 3 cards). */
export const featuredProducts: Product[] = [products[0], products[1], products[2]];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(locale: string, price: number): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }).format(price);
}
