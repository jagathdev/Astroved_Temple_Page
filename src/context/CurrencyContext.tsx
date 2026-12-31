'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { SupportedCurrency } from '../types/product';

interface CurrencyContextValue {
  currency: SupportedCurrency;
  currencySymbol: string;
  isCurrencyReady: boolean;
  setCurrency: (currency: SupportedCurrency) => void;
}

const CURRENCY_COOKIE_NAME = 'currentcurrency';
const CURRENCY_SYMBOL_COOKIE_NAME = 'currencysymbol';
const ALLOWED_CURRENCIES = new Set<SupportedCurrency>([
  'INR',
  'USD',
  'MYR',
]);

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

function getCookieValue(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    if (key.toLowerCase() === name.toLowerCase()) {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return null;
}

function readCurrencyFromCookie(): SupportedCurrency {
  try {
    const currency = getCookieValue(CURRENCY_COOKIE_NAME) as
      | SupportedCurrency
      | undefined;
    if (currency && ALLOWED_CURRENCIES.has(currency)) {
      return currency;
    }
  } catch (error) {
    console.error("Currency cookie not found", error)
  }
  return 'INR';
}

function readCurrencySymbolFromCookie(): string {
  try {
    const saved = getCookieValue(CURRENCY_SYMBOL_COOKIE_NAME)?.trim();
    if (saved) return saved;
  } catch (error) {
    console.error("Currency cookie not found", error)
  }
  return '';
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<SupportedCurrency>('INR');
  const [currencySymbol, setCurrencySymbol] = useState<string>('');
  const [isCurrencyReady, setIsCurrencyReady] = useState(false);

  useEffect(() => {
    setCurrency(readCurrencyFromCookie());
    setCurrencySymbol(readCurrencySymbolFromCookie());
    setIsCurrencyReady(true);
  }, []);

  return (
    <CurrencyContext.Provider value={{ currency, currencySymbol, isCurrencyReady, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used inside CurrencyProvider');
  return ctx;
}
