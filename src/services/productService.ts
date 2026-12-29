import { httpClient } from './httpClient';
import { GLOBAL_RITUAL_PRODUCT_IDS } from '../config/productConfig';
import type {
  RitualCategory,
  SupportedCurrency,
  TempleProduct,
} from '../types/product';

interface RawNormalizedProduct {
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
  variations: TempleProduct['variations'];
  fetchedAt: string;
}

function inferCategory(
  product: RawNormalizedProduct,
  fallback: RitualCategory
): RitualCategory {
  const model = product.modelNumber.toLowerCase();
  if (model.includes('abhishekam')) return 'abhishekam';
  if (model.includes('homa') || model.includes('fire')) return 'homa';
  if (model.includes('pooja') || model.includes('puja')) return 'pooja';
  return fallback;
}

export async function getProductsByProductId(
  productId: number,
  options?: {
    locale?: string;
    currency?: SupportedCurrency;
    categoryHint?: RitualCategory;
  }
): Promise<TempleProduct> {
  const locale = options?.locale ?? 'en-US';
  const currency = options?.currency ?? 'INR';
  const categoryHint = options?.categoryHint ?? 'pooja';

  const { data } = await httpClient.get<RawNormalizedProduct>(
    `/products/${productId}`,
    {
      params: { locale, currency },
    }
  );

  return {
    ...data,
    category: inferCategory(data, categoryHint),
  };
}

export async function fetchProductsByIds(
  ids: number[],
  options?: {
    locale?: string;
    currency?: SupportedCurrency;
    categoryHint?: RitualCategory;
  }
): Promise<TempleProduct[]> {
  const uniqueIds = Array.from(new Set(ids));
  const results = await Promise.all(
    uniqueIds.map((id) =>
      getProductsByProductId(id, options).catch(() => null)
    )
  );
  const valid = results.filter((item): item is TempleProduct => item !== null);
  if (uniqueIds.length > 0 && valid.length === 0) {
    throw new Error('Unable to load ritual products from AstroVed right now.');
  }
  return valid;
}

export async function getAbhishekamProducts(
  currency: SupportedCurrency = 'INR'
): Promise<TempleProduct[]> {
  return fetchProductsByIds(GLOBAL_RITUAL_PRODUCT_IDS.abhishekam, {
    currency,
    categoryHint: 'abhishekam',
  });
}

export async function getHomaProducts(
  currency: SupportedCurrency = 'INR'
): Promise<TempleProduct[]> {
  return fetchProductsByIds(GLOBAL_RITUAL_PRODUCT_IDS.homa, {
    currency,
    categoryHint: 'homa',
  });
}

export async function getPoojaProducts(
  currency: SupportedCurrency = 'INR'
): Promise<TempleProduct[]> {
  return fetchProductsByIds(GLOBAL_RITUAL_PRODUCT_IDS.pooja, {
    currency,
    categoryHint: 'pooja',
  });
}

export async function getTempleProducts(
  ids: number[],
  category: RitualCategory,
  currency: SupportedCurrency = 'INR'
): Promise<TempleProduct[]> {
  return fetchProductsByIds(ids, {
    currency,
    categoryHint: category,
  });
}
