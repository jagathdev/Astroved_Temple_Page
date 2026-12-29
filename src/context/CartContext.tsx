import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import { toast } from 'sonner';
import {
  ASTROVED_SHOPPING_CART_URL,
  addToAstroVedRemoteCart,
  clearAstroVedRemoteCartSession,
  clearStoredCart,
  fetchAstroVedRemoteCart,
  loadStoredCart,
  saveStoredCart,
} from '../services/cartService';
import type { CartItem } from '../types/cart';

interface RemoteCartState {
  remoteTotalText: string;
  remoteSyncedCount: number;
  remoteCartUrl: string;
  upstreamReachable: boolean;
  isSyncing: boolean;
  lastSyncedAt: string | null;
  error: string | null;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, 'cartKey' | 'quantity'>, qty?: number) => void;
  updateQuantity: (cartKey: string, quantity: number) => void;
  removeItem: (cartKey: string) => void;
  clearCart: () => void;
  syncRemoteCart: () => Promise<void>;
  remoteCart: RemoteCartState;
  totalCount: number;
  subtotal: number;
  primaryCurrencyCode: string;
  primaryCurrencySymbol: string;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadStoredCart);
  const [isOpen, setIsOpen] = useState(false);
  const [remoteCart, setRemoteCart] = useState<RemoteCartState>({
    remoteTotalText: '',
    remoteSyncedCount: 0,
    remoteCartUrl: ASTROVED_SHOPPING_CART_URL,
    upstreamReachable: false,
    isSyncing: false,
    lastSyncedAt: null,
    error: null,
  });

  useEffect(() => {
    saveStoredCart(items);
  }, [items]);

  const { totalCount, subtotal, primaryCurrencyCode, primaryCurrencySymbol } =
    useMemo(() => {
      const count = items.reduce((sum, item) => sum + item.quantity, 0);
      const sum = items.reduce(
        (acc, item) => acc + item.unitPrice * item.quantity,
        0
      );
      return {
        totalCount: count,
        subtotal: sum,
        primaryCurrencyCode: items[0]?.currencyCode ?? 'INR',
        primaryCurrencySymbol: items[0]?.currencySymbol ?? '₹',
      };
    }, [items]);

  const syncRemoteCart = useCallback(async () => {
    setRemoteCart((prev) => ({ ...prev, isSyncing: true, error: null }));
    try {
      const data = await fetchAstroVedRemoteCart(primaryCurrencyCode);
      setRemoteCart({
        remoteTotalText: data.remoteTotalText || '',
        remoteSyncedCount: data.syncedProductsCount ?? 0,
        remoteCartUrl: data.remoteCartUrl || ASTROVED_SHOPPING_CART_URL,
        upstreamReachable: Boolean(data.upstreamReachable),
        isSyncing: false,
        lastSyncedAt: data.syncedAt ?? new Date().toISOString(),
        error: data.error ?? null,
      });
    } catch {
      setRemoteCart((prev) => ({
        ...prev,
        isSyncing: false,
        upstreamReachable: false,
        error: 'Could not sync with AstroVed cart right now.',
      }));
    }
  }, [primaryCurrencyCode]);

  useEffect(() => {
    if (isOpen) {
      void syncRemoteCart();
    }
  }, [isOpen, syncRemoteCart]);

  const addItem = (
    item: Omit<CartItem, 'cartKey' | 'quantity'>,
    qty = 1
  ) => {
    const cartKey = [
      item.productId,
      item.variationId,
      item.subVariationId ?? 'none',
      item.currencyCode,
    ].join(':');

    setItems((prev) => {
      const existing = prev.find((p) => p.cartKey === cartKey);
      if (existing) {
        return prev.map((p) =>
          p.cartKey === cartKey
            ? {
                ...p,
                quantity: p.quantity + qty,
                sankalpaNote: item.sankalpaNote || p.sankalpaNote,
              }
            : p
        );
      }
      return [...prev, { ...item, cartKey, quantity: qty }];
    });

    toast.success(`Added to cart: ${item.productName}`);
    setIsOpen(true);

    setRemoteCart((prev) => ({ ...prev, isSyncing: true, error: null }));
    void addToAstroVedRemoteCart({
      productId: item.productId,
      productName: item.productName,
      currency: item.currencyCode,
    })
      .then((res) => {
        setRemoteCart({
          remoteTotalText: res.remoteTotalText || '',
          remoteSyncedCount: res.syncedProductsCount ?? 0,
          remoteCartUrl: res.remoteCartUrl || ASTROVED_SHOPPING_CART_URL,
          upstreamReachable: Boolean(res.ok),
          isSyncing: false,
          lastSyncedAt: res.syncedAt ?? new Date().toISOString(),
          error: null,
        });
        if (res.added) {
          toast.success(`Synced with AstroVed cart (#${item.productId})`);
        }
      })
      .catch(() => {
        setRemoteCart((prev) => ({
          ...prev,
          isSyncing: false,
          error: 'Saved locally — use "Add on AstroVed" link to sync directly.',
        }));
      });
  };

  const updateQuantity = (cartKey: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(cartKey);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.cartKey === cartKey ? { ...item, quantity } : item
      )
    );
  };

  const removeItem = (cartKey: string) => {
    setItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const clearCart = () => {
    setItems([]);
    clearStoredCart();
    setRemoteCart((prev) => ({
      ...prev,
      remoteSyncedCount: 0,
      remoteTotalText: '',
    }));
    void clearAstroVedRemoteCartSession().catch(() => {});
  };

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        syncRemoteCart,
        remoteCart,
        totalCount,
        subtotal,
        primaryCurrencyCode,
        primaryCurrencySymbol,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
