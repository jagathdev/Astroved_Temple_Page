export const CURRENCY_COOKIE_NAME = 'currentcurrency';
export const CURRENCY_SYMBOL_COOKIE_NAME = 'currencysymbol';

export const CURRENCY_SYMBOLS: Record<string, string> = {
  INR: '₹',
  USD: 'US $',
  MYR: 'MYR'
};

function getCookieValue(cookieName: string): string | undefined {
  if (typeof document === 'undefined') {
    return undefined;
  }

  const escapedName = cookieName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${escapedName}=([^;]*)`)
  );

  if (!match || !match[1]) {
    return undefined;
  }

  const value = decodeURIComponent(match[1]).trim();
  return value || undefined;
}

export function getCurrencyFromCookie(
  cookieName = CURRENCY_COOKIE_NAME
): string | undefined {
  const value = getCookieValue(cookieName);
  return value ? value.toUpperCase() : undefined;
}

export function getCurrencySymbolFromCookie(
  cookieName = CURRENCY_SYMBOL_COOKIE_NAME
): string | undefined {
  return getCookieValue(cookieName);
}

export function getCurrencySymbol(currencyCode: string): string {
  return (
    getCurrencySymbolFromCookie() ??
    CURRENCY_SYMBOLS[currencyCode] ??
    currencyCode
  );
}

export function formatPrice(
  amount: number | null | undefined,
  currencySymbol?: string,
  currencyCode?: string
): string {
  if (amount === null || amount === undefined || !Number.isFinite(amount)) {
    return 'Select package';
  }

  const resolvedCode = (
    currencyCode ||
    getCurrencyFromCookie() ||
    'INR'
  ).toUpperCase();
  const locale = resolvedCode === 'INR' ? 'en-IN' : 'en-US';
  const hasDecimals = Math.round(amount * 100) % 100 !== 0;

  const formattedNumber = new Intl.NumberFormat(locale, {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 0,
  }).format(amount);

  const prefix =
    getCurrencySymbolFromCookie() ||
    currencySymbol ||
    CURRENCY_SYMBOLS[resolvedCode] ||
    resolvedCode;

  return `${prefix} ${formattedNumber}`;
}

export function getDiscountPercent(
  listPrice: number | null | undefined,
  sellingPrice: number | null | undefined
): number | null {
  if (
    typeof listPrice !== 'number' ||
    typeof sellingPrice !== 'number' ||
    listPrice <= 0 ||
    sellingPrice >= listPrice
  ) {
    return null;
  }
  return Math.round(((listPrice - sellingPrice) / listPrice) * 100);
}
