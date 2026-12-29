import type { CartItem } from '../types/cart';

const CART_STORAGE_KEY = 'astroved_temple_cart_v1';

export function loadStoredCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        Boolean(item) &&
        typeof item.cartKey === 'string' &&
        typeof item.productId === 'number' &&
        typeof item.unitPrice === 'number' &&
        typeof item.quantity === 'number'
    );
  } catch {
    return [];
  }
}

export function saveStoredCart(items: CartItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage quota or restricted mode
  }
}

export function clearStoredCart(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(CART_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Integration adapter prepared for existing AstroVed checkout redirect/API.
 * Does not invent private authentication or payment endpoints.
 */
export function buildAstroVedCartSummary(items: CartItem[]) {
  return {
    items: items.map((item) => ({
      productId: item.productId,
      variationId: item.variationId,
      subVariationId: item.subVariationId,
      quantity: item.quantity,
      currencyCode: item.currencyCode,
      sankalpaNote: item.sankalpaNote ?? '',
    })),
    itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
    subtotal: items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0),
  };
}
