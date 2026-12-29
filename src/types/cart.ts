import type { RitualCategory } from './product';

export interface CartItem {
  cartKey: string;
  productId: number;
  productName: string;
  templeSlug: string;
  templeName: string;
  category: RitualCategory;
  imageUrl: string;
  variationId: string;
  variationName: string;
  subVariationId?: string;
  subVariationName?: string;
  unitPrice: number;
  listPrice: number | null;
  currencyCode: string;
  currencySymbol: string;
  quantity: number;
  sankalpaNote?: string;
}

export interface CurrencyMeta {
  code: 'INR' | 'USD' | 'EUR' | 'GBP' | 'SGD';
  label: string;
  symbol: string;
}
