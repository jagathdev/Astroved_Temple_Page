import { useQuery } from '@tanstack/react-query';
import { GLOBAL_RITUAL_PRODUCT_IDS } from '../config/productConfig';
import { getTempleProducts } from '../services/productService';
import type { RitualCategory, SupportedCurrency } from '../types/product';
import type { Temple } from '../types/temple';

export type TempleServiceTab = 'all' | 'abhishekam' | 'homa' | 'pooja';

function resolveTabProductIds(temple: Temple, tab: TempleServiceTab): number[] {
  const mapping = temple.liveProductIds;
  if (mapping) {
    if (tab === 'all') {
      return Array.from(
        new Set([
          ...(mapping.abhishekam ?? []),
          ...(mapping.homa ?? []),
          ...(mapping.pooja ?? []),
        ])
      );
    }
    return [...(mapping[tab] ?? [])];
  }

  // Only fetch the single primary product ID for each ritual tab (prevents redundant API calls)
  if (tab === 'all') {
    return [
      ...GLOBAL_RITUAL_PRODUCT_IDS.abhishekam.slice(0, 1),
      ...GLOBAL_RITUAL_PRODUCT_IDS.homa.slice(0, 1),
      ...GLOBAL_RITUAL_PRODUCT_IDS.pooja.slice(0, 1),
    ];
  }
  return (GLOBAL_RITUAL_PRODUCT_IDS[tab] ?? []).slice(0, 1);
}

/**
 * Lazily fetches only the products for the currently selected tab.
 * Uses TanStack Query caching to avoid duplicate API requests on tab switches.
 */
export function useTempleProducts(
  temple: Temple | undefined,
  activeTab: TempleServiceTab,
  currency: SupportedCurrency,
  enabled = true
) {
  const ids = temple ? resolveTabProductIds(temple, activeTab) : [];
  const categoryHint: RitualCategory =
    activeTab === 'all' ? 'special' : activeTab;

  return useQuery({
    queryKey: [
      'temple-products',
      temple?.slug,
      activeTab,
      currency,
      ids.join(','),
    ],
    queryFn: () => getTempleProducts(ids, categoryHint, currency),
    enabled: enabled && Boolean(temple) && ids.length > 0,
    staleTime: 5 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
    retry: 1,
  });
}
