export type CategorySlug =
  | 'all'
  | 'outerwear'
  | 'knitwear'
  | 'tees'
  | 'trousers'
  | 'jerseys'
  | 'archive';

export type SizeOption = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: Exclude<CategorySlug, 'all'>;
  categoryLabel: string;
  priceInr: number;
  compareAtInr?: number;
  badge?: 'NEW' | 'BESTSELLER' | 'LIMITED' | 'ARCHIVE';
  image: string;
  secondaryImage: string;
  backdropColor: string;
  colorName: string;
  colorHex: string;
  sizes: SizeOption[];
  inStock: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  fabric: string;
  gsmWeight: string;
  fit: string;
  origin: string;
  care: string[];
  description: string;
  details: string[];
  rating: number;
  reviewCount: number;
}

export interface CategoryCollection {
  slug: Exclude<CategorySlug, 'all'>;
  title: string;
  eyebrow: string;
  tagline: string;
  image: string;
  count: number;
}

export interface LookbookFrame {
  id: string;
  title: string;
  season: string;
  location: string;
  caption: string;
  image: string;
  featuredProductSlugs: string[];
}

export interface CartItem {
  product: Product;
  size: SizeOption;
  quantity: number;
}

export interface FaqItem {
  id: string;
  category: 'Store & Styling' | 'Sizing & Craft' | 'Shipping & Returns' | 'Orders & Payment';
  question: string;
  answer: string;
}
