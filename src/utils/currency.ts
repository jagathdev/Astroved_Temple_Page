function getCurrencySymbolFromCookie(): string {
  if (typeof document === 'undefined') return '';
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    if (key.toLowerCase() === 'currencysymbol') {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return '';
}

export function formatPrice(
  amount: number | null | undefined,
  currencySymbol = '₹',
  currencyCode = 'INR'
): string {
  if (amount === null || amount === undefined || !Number.isFinite(amount)) {
    return 'Select package';
  }

  const locale = currencyCode === 'INR' ? 'en-IN' : 'en-US';
  const hasDecimals = Math.round(amount * 100) % 100 !== 0;

  const formattedNumber = new Intl.NumberFormat(locale, {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 0,
  }).format(amount);

  const prefix = getCurrencySymbolFromCookie() || currencySymbol;

  return prefix ? `${prefix} ${formattedNumber}` : formattedNumber;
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
