import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { toast } from 'sonner';
import {
  clearStoredCart,
  loadStoredCart,
  saveStoredCart,
} from '../services/cartService';
import type { CartItem } from '../types/cart';

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, 'cartKey' | 'quantity'>, qty?: number) => void;
  updateQuantity: (cartKey: string, quantity: number) => void;
  removeItem: (cartKey: string) => void;
  clearCart: () => void;
  totalCount: number;
  subtotal: number;
  primaryCurrencyCode: string;
  primaryCurrencySymbol: string;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadStoredCart);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    saveStoredCart(items);
  }, [items]);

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
  };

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
