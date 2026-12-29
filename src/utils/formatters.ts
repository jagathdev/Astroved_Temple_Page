import type {
  ResolvedPackageOption,
  RitualCategory,
  TempleProduct,
} from '../types/product';

export function truncateText(text: string, maxLength: number): string {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  const sliced = text.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

export function getCategoryLabel(category: RitualCategory): string {
  switch (category) {
    case 'abhishekam':
      return 'Abhishekam';
    case 'homa':
      return 'Homa';
    case 'pooja':
      return 'Pooja';
    case 'special':
      return 'Special Services';
    default:
      return 'Ritual';
  }
}

export function flattenProductPackages(product: TempleProduct): ResolvedPackageOption[] {
  const options: ResolvedPackageOption[] = [];
  for (const v of product.variations) {
    if (v.subVariations && v.subVariations.length > 0) {
      for (const sv of v.subVariations) {
        options.push({
          variationId: v.variationId,
          variationName: v.name,
          subVariationId: sv.subVariationId,
          subVariationName: sv.name,
          label: `${v.name} — ${sv.name}`,
          listPrice: sv.listPrice,
          sellingPrice: sv.sellingPrice,
          currencyCode: sv.currencyCode,
          currencySymbol: sv.currencySymbol,
        });
      }
    } else {
      options.push({
        variationId: v.variationId,
        variationName: v.name,
        label: v.name,
        listPrice: v.listPrice,
        sellingPrice: v.sellingPrice,
        currencyCode: v.currencyCode,
        currencySymbol: v.currencySymbol,
      });
    }
  }
  return options;
}

export function getStartingPrice(product: TempleProduct): ResolvedPackageOption | null {
  const options = flattenProductPackages(product).filter(
    (opt) => typeof opt.sellingPrice === 'number' && opt.sellingPrice > 0
  );
  if (options.length === 0) return null;
  return options.reduce((min, curr) =>
    (curr.sellingPrice ?? Infinity) < (min.sellingPrice ?? Infinity) ? curr : min
  );
}

export function getSafeHref(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // Allow safe root-relative paths
    if (url.startsWith('/') && !url.startsWith('//')) return url;
  }
  return '#';
}
