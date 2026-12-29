import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { SupportedCurrency } from '../types/product';

interface CurrencyContextValue {
  currency: SupportedCurrency;
  setCurrency: (currency: SupportedCurrency) => void;
}

const CURRENCY_STORAGE_KEY = 'astroved_temple_currency';

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

function getInitialCurrency(): SupportedCurrency {
  if (typeof window === 'undefined') return 'INR';
  try {
    const saved = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
    if (
      saved === 'INR' ||
      saved === 'USD' ||
      saved === 'EUR' ||
      saved === 'GBP' ||
      saved === 'SGD'
    ) {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return 'INR';
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<SupportedCurrency>(
    getInitialCurrency
  );

  const setCurrency = (next: SupportedCurrency) => {
    setCurrencyState(next);
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used inside CurrencyProvider');
  return ctx;
}
