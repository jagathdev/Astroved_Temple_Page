import { useQuery } from '@tanstack/react-query';
import {
  fetchProductsByIds,
  getProductsByProductId,
} from '../services/productService';
import type { RitualCategory, SupportedCurrency } from '../types/product';

export function useProductById(
  productId: number | null,
  currency: SupportedCurrency,
  categoryHint: RitualCategory = 'pooja'
) {
  return useQuery({
    queryKey: ['astroved-product', productId, currency],
    queryFn: () => {
      if (!productId) {
        throw new Error('Missing product ID');
      }
      return getProductsByProductId(productId, { currency, categoryHint });
    },
    enabled: Boolean(productId),
    staleTime: 5 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
    retry: 1,
  });
}

export function useProductsByIds(
  ids: number[],
  currency: SupportedCurrency,
  categoryHint: RitualCategory,
  enabled = true
) {
  const sortedKey = [...ids].sort((a, b) => a - b).join(',');
  return useQuery({
    queryKey: ['astroved-products', sortedKey, currency, categoryHint],
    queryFn: () => fetchProductsByIds(ids, { currency, categoryHint }),
    enabled: enabled && ids.length > 0,
    staleTime: 5 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
    retry: 1,
  });
}
