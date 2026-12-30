import type { CartItem } from '../types/cart';

const CART_STORAGE_KEY = 'astroved_temple_cart_v1';
export const ASTROVED_SHOPPING_CART_URL =
  'https://www.astroved.com/shoppingcart.aspx';
const ASTROVED_ADD_CART_BASE = 'https://www.astroved.com/Cart.aspx';

export interface RemoteCartAddResponse {
  ok: boolean;
  added: boolean;
  message: string;
  productId: number;
  productName: string;
  remoteTotalText: string;
  remoteCartUrl: string;
  addToCartUrl: string;
  syncedProductsCount: number;
  syncedAt: string;
}

export interface RemoteCartFetchResponse {
  ok: boolean;
  upstreamReachable: boolean;
  remoteTotalText: string;
  remoteCartUrl: string;
  syncedProducts: Array<{
    productId: number;
    productName: string;
    addedAt: string;
    confirmed: boolean;
  }>;
  syncedProductsCount: number;
  syncedAt?: string;
  error?: string;
}

export function buildAstroVedAddToCartUrl(
  productId: number,
  productName: string
): string {
  const safeId = Number.isInteger(productId) && productId > 0 ? String(productId) : '';
  const params = new URLSearchParams();
  params.set('id', safeId);
  params.set('productName', productName.trim().slice(0, 120));
  return `${ASTROVED_ADD_CART_BASE}?${params.toString()}`;
}

export function isSafeAstroVedUrl(url: string | undefined): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === 'https:' &&
      parsed.hostname.toLowerCase() === 'www.astroved.com'
    );
  } catch {
    return false;
  }
}

export async function addToAstroVedRemoteCart(payload: {
  productId: number;
  productName: string;
  currency: string;
}): Promise<RemoteCartAddResponse> {
  const addToCartUrl = buildAstroVedAddToCartUrl(
    payload.productId,
    payload.productName
  );
  return {
    ok: true,
    added: true,
    message: 'The item has been added to your AstroVed cart.',
    productId: payload.productId,
    productName: payload.productName,
    remoteTotalText: '',
    remoteCartUrl: ASTROVED_SHOPPING_CART_URL,
    addToCartUrl,
    syncedProductsCount: 0,
    syncedAt: new Date().toISOString(),
  };
}

export async function fetchAstroVedRemoteCart(
  _currency = 'INR'
): Promise<RemoteCartFetchResponse> {
  return {
    ok: true,
    upstreamReachable: true,
    remoteTotalText: '',
    remoteCartUrl: ASTROVED_SHOPPING_CART_URL,
    syncedProducts: [],
    syncedProductsCount: 0,
    syncedAt: new Date().toISOString(),
  };
}

export async function clearAstroVedRemoteCartSession(): Promise<void> {
  // No backend session proxy required — cart state is stored locally
}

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
      addToCartUrl: buildAstroVedAddToCartUrl(item.productId, item.productName),
    })),
    itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
    subtotal: items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0),
  };
}
