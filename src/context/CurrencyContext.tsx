import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { SupportedCurrency } from '../types/product';
import { CURRENCY_COOKIE_NAME, getCurrencyFromCookie } from '../utils/currency';

interface CurrencyContextValue {
  currency: SupportedCurrency;
  setCurrency: (currency: SupportedCurrency) => void;
}

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

function isSupportedCurrency(value: string | undefined): value is SupportedCurrency {
  return (
    value === 'INR' ||
    value === 'USD' ||
    value === 'MYR'
  );
}

function getInitialCurrency(): SupportedCurrency {
  const fromCookie = getCurrencyFromCookie();
  if (isSupportedCurrency(fromCookie)) {
    return fromCookie;
  }
  return 'INR';
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<SupportedCurrency>(
    getInitialCurrency
  );

  const setCurrency = (next: SupportedCurrency) => {
    setCurrencyState(next);
    if (typeof document !== 'undefined') {
      document.cookie = `${CURRENCY_COOKIE_NAME}=${encodeURIComponent(next)}; path=/; max-age=31536000; SameSite=Lax`;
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
