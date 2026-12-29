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

  const prefix =
    currencyCode === 'INR'
      ? '₹'
      : currencyCode === 'USD'
        ? 'US $'
        : currencyCode === 'EUR'
          ? '€'
          : currencyCode === 'GBP'
            ? '£'
            : currencyCode === 'SGD'
              ? 'S$'
              : currencySymbol;

  return `${prefix}${formattedNumber}`;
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
