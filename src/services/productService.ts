import axios from 'axios';
import { GLOBAL_RITUAL_PRODUCT_IDS } from '../config/productConfig';
import type {
  RitualCategory,
  SupportedCurrency,
  TempleProduct,
} from '../types/product';

const DEFAULT_API_BASE_URL =
  'https://webservice.astroved.com/api/product/GetProductsByProductId';

function getApiBaseUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_ASTROVED_API_BASE_URL?.trim();
  return (envUrl || DEFAULT_API_BASE_URL).replace(/\/+$/, '');
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;?/gi, '&')
    .replace(/&lt;?/gi, '<')
    .replace(/&gt;?/gi, '>')
    .replace(/&quot;?/gi, '"')
    .replace(/&#39;?|&apos;?/gi, "'")
    .replace(/&rsquo;?/gi, '’')
    .replace(/&lsquo;?/gi, '‘')
    .replace(/&rdquo;?/gi, '”')
    .replace(/&ldquo;?/gi, '“')
    .replace(/&ndash;?/gi, '–')
    .replace(/&mdash;?/gi, '—')
    .replace(/&nbsp;?/gi, ' ');
}

function stripHtml(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  // 1. Decode entities FIRST (twice for double-encoded strings like &amp;rsquo;)
  let text = decodeHtmlEntities(decodeHtmlEntities(raw));
  // 2. Remove comments, scripts, styles, hidden display:none blocks, and legacy nav menu
  text = text
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<div[^>]*style=["'][^"']*display\s*:\s*none[^"']*["'][^>]*>[\s\S]*?<\/div>/gi, ' ')
    .replace(/<div[^>]*class=["'][^"']*detail-header[^"']*["'][^>]*>[\s\S]*?<\/div>/gi, ' ')
    // 3. Preserve clean paragraph & list breaks
    .replace(/<\/(p|div|h1|h2|h3|h4|h5|h6|li)>/gi, '\n\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<li[^>]*>/gi, '• ')
    // 4. Strip ALL remaining HTML tags
    .replace(/<[^>]+>/g, ' ')
    // 5. Clean stray entities and normalize whitespace
    .replace(/&#\d+;/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/\n\s*\n\s*\n+/g, '\n\n')
    .trim();
  return text;
}

function sanitizeImageUrl(url: unknown): string {
  if (typeof url !== 'string' || !url.trim()) return '';
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.protocol === 'http:'
        ? url.trim().replace(/^http:\/\//i, 'https://')
        : parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}

function normalizeUpstreamProduct(
  raw: Record<string, unknown>,
  currency: SupportedCurrency
) {
  const variationsRaw = Array.isArray(raw.Variations) ? raw.Variations : [];

  const variations = variationsRaw
    .filter((v): v is Record<string, unknown> => Boolean(v && typeof v === 'object'))
    .filter((v) => v.Ishidden !== true)
    .map((v) => {
      const subRaw = Array.isArray(v.SubVariations) ? v.SubVariations : [];
      const subVariations = subRaw
        .filter((sv): sv is Record<string, unknown> => Boolean(sv && typeof sv === 'object'))
        .map((sv) => ({
          subVariationId: String(sv.SubVariationId ?? ''),
          name:
            typeof sv.SubVariationName === 'string'
              ? sv.SubVariationName.trim()
              : '',
          typeName:
            typeof sv.VariationTypeName === 'string'
              ? sv.VariationTypeName.trim()
              : 'Duration',
          listPrice: typeof sv.ListModifier === 'number' ? sv.ListModifier : null,
          sellingPrice:
            typeof sv.SellingModifier === 'number' ? sv.SellingModifier : null,
          currencyCode:
            typeof sv.CurrencyCode === 'string' && sv.CurrencyCode
              ? sv.CurrencyCode
              : currency,
          currencySymbol:
            typeof sv.CurrencySymbol === 'string' && sv.CurrencySymbol
              ? sv.CurrencySymbol
              : currency === 'INR'
                ? '₹'
                : 'US $',
        }))
        .filter((sv) => sv.name.length > 0);

      return {
        variationId: String(v.VariationId ?? ''),
        name: typeof v.VariationName === 'string' ? v.VariationName.trim() : '',
        typeName:
          typeof v.VariationTypeName === 'string'
            ? v.VariationTypeName.trim()
            : 'Package',
        listPrice: typeof v.ListModifier === 'number' ? v.ListModifier : null,
        sellingPrice:
          typeof v.SellingModifier === 'number' ? v.SellingModifier : null,
        currencyCode:
          typeof v.CurrencyCode === 'string' && v.CurrencyCode
            ? v.CurrencyCode
            : currency,
        currencySymbol:
          typeof v.CurrencySymbol === 'string' && v.CurrencySymbol
            ? v.CurrencySymbol
            : currency === 'INR'
              ? '₹'
              : 'US $',
        imageUrl: sanitizeImageUrl(v.ImageURL),
        subVariations,
      };
    })
    .filter((v) => v.name.length > 0);

  return {
    productId: Number(raw.ProductId) || 0,
    productName: typeof raw.ProductName === 'string' ? raw.ProductName.trim() : '',
    modelNumber: typeof raw.ModelNumber === 'string' ? raw.ModelNumber.trim() : '',
    departmentName:
      typeof raw.DepartmentName === 'string' ? raw.DepartmentName.trim() : '',
    imageUrl: sanitizeImageUrl(raw.ImageUrl),
    shortDescription: stripHtml(raw.ShortDescription),
    longDescription: stripHtml(raw.LongDescription),
    active: Boolean(raw.Active),
    isFeatured: Boolean(raw.IsFeatured),
    hasFreeShipping: Boolean(raw.HasFreeShipping),
    variations,
    fetchedAt: new Date().toISOString(),
  };
}

function inferCategory(
  product: { modelNumber: string },
  fallback: RitualCategory
): RitualCategory {
  const model = product.modelNumber.toLowerCase();
  if (model.includes('abhishekam')) return 'abhishekam';
  if (model.includes('homa') || model.includes('fire')) return 'homa';
  if (model.includes('pooja') || model.includes('puja')) return 'pooja';
  return fallback;
}

export async function getProductsByProductId(
  productId: number,
  options?: {
    locale?: string;
    currency?: SupportedCurrency;
    categoryHint?: RitualCategory;
  }
): Promise<TempleProduct> {
  const locale = options?.locale ?? 'en-US';
  const currency = options?.currency ?? 'INR';
  const categoryHint = options?.categoryHint ?? 'pooja';

  const url = `${getApiBaseUrl()}/${encodeURIComponent(productId)}/${encodeURIComponent(locale)}/${encodeURIComponent(currency)}/1`;

  const { data } = await axios.get<Record<string, unknown>>(url, {
    timeout: 12000,
    headers: { Accept: 'application/json' },
  });

  if (!data || typeof data !== 'object' || !data.ProductId) {
    throw new Error('Product not found in AstroVed catalog.');
  }

  const normalized = normalizeUpstreamProduct(data, currency);

  return {
    ...normalized,
    category: inferCategory(normalized, categoryHint),
  };
}

export async function fetchProductsByIds(
  ids: number[],
  options?: {
    locale?: string;
    currency?: SupportedCurrency;
    categoryHint?: RitualCategory;
  }
): Promise<TempleProduct[]> {
  const uniqueIds = Array.from(new Set(ids));
  const results = await Promise.all(
    uniqueIds.map((id) =>
      getProductsByProductId(id, options).catch(() => null)
    )
  );
  const valid = results.filter((item): item is TempleProduct => item !== null);
  if (uniqueIds.length > 0 && valid.length === 0) {
    throw new Error('Unable to load ritual products from AstroVed right now.');
  }
  return valid;
}

export async function getAbhishekamProducts(
  currency: SupportedCurrency = 'INR'
): Promise<TempleProduct[]> {
  return fetchProductsByIds(GLOBAL_RITUAL_PRODUCT_IDS.abhishekam, {
    currency,
    categoryHint: 'abhishekam',
  });
}

export async function getHomaProducts(
  currency: SupportedCurrency = 'INR'
): Promise<TempleProduct[]> {
  return fetchProductsByIds(GLOBAL_RITUAL_PRODUCT_IDS.homa, {
    currency,
    categoryHint: 'homa',
  });
}

export async function getPoojaProducts(
  currency: SupportedCurrency = 'INR'
): Promise<TempleProduct[]> {
  return fetchProductsByIds(GLOBAL_RITUAL_PRODUCT_IDS.pooja, {
    currency,
    categoryHint: 'pooja',
  });
}

export async function getTempleProducts(
  ids: number[],
  category: RitualCategory,
  currency: SupportedCurrency = 'INR'
): Promise<TempleProduct[]> {
  return fetchProductsByIds(ids, {
    currency,
    categoryHint: category,
  });
}
