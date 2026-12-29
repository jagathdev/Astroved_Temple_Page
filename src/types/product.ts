export type RitualCategory = 'abhishekam' | 'homa' | 'pooja' | 'special';

export type SupportedCurrency = 'INR' | 'USD' | 'EUR' | 'GBP' | 'SGD';

export interface ProductSubVariation {
  subVariationId: string;
  name: string;
  typeName: string;
  listPrice: number | null;
  sellingPrice: number | null;
  currencyCode: string;
  currencySymbol: string;
}

export interface ProductVariation {
  variationId: string;
  name: string;
  typeName: string;
  listPrice: number | null;
  sellingPrice: number | null;
  currencyCode: string;
  currencySymbol: string;
  imageUrl: string;
  subVariations: ProductSubVariation[];
}

export interface TempleProduct {
  productId: number;
  productName: string;
  modelNumber: string;
  departmentName: string;
  imageUrl: string;
  shortDescription: string;
  longDescription: string;
  active: boolean;
  isFeatured: boolean;
  hasFreeShipping: boolean;
  variations: ProductVariation[];
  category: RitualCategory;
  fetchedAt: string;
}

export interface ResolvedPackageOption {
  variationId: string;
  variationName: string;
  subVariationId?: string;
  subVariationName?: string;
  label: string;
  listPrice: number | null;
  sellingPrice: number | null;
  currencyCode: string;
  currencySymbol: string;
}
