import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const ALLOWED_LOCALES = new Set(['en-US']);
const ALLOWED_CURRENCIES = new Set(['INR', 'USD', 'EUR', 'GBP', 'SGD', 'MYR']);
const ALLOWED_UPSTREAM_HOST = 'webservice.astroved.com';
const DEFAULT_BASE_URL =
  'https://webservice.astroved.com/api/product/GetProductsByProductId';

function resolveSafeBaseUrl(): string {
  const configured = process.env.ASTROVED_API_BASE_URL?.trim();
  if (!configured) return DEFAULT_BASE_URL;
  try {
    const parsed = new URL(configured);
    if (
      parsed.protocol === 'https:' &&
      parsed.hostname.toLowerCase() === ALLOWED_UPSTREAM_HOST
    ) {
      return configured.replace(/\/+$/, '');
    }
  } catch {
    // Fall back to verified default base URL
  }
  return DEFAULT_BASE_URL;
}

const ASTROVED_BASE_URL = resolveSafeBaseUrl();

interface CacheEntry {
  data: unknown;
  expiresAt: number;
}

const CACHE_TTL_MS = 5 * 60 * 1000;
const MAX_CACHE_ENTRIES = 200;
const productCache = new Map<string, CacheEntry>();

function stripHtml(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\d+);/g, (_m, code) => {
      const n = Number(code);
      return Number.isFinite(n) && n > 0 && n < 1114112
        ? String.fromCodePoint(n)
        : '';
    })
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n\s*\n+/g, '\n\n')
    .trim();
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

function normalizeUpstreamProduct(raw: Record<string, unknown>, currency: string) {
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
          name: typeof sv.SubVariationName === 'string' ? sv.SubVariationName.trim() : '',
          typeName:
            typeof sv.VariationTypeName === 'string' ? sv.VariationTypeName.trim() : 'Duration',
          listPrice: typeof sv.ListModifier === 'number' ? sv.ListModifier : null,
          sellingPrice: typeof sv.SellingModifier === 'number' ? sv.SellingModifier : null,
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
          typeof v.VariationTypeName === 'string' ? v.VariationTypeName.trim() : 'Package',
        listPrice: typeof v.ListModifier === 'number' ? v.ListModifier : null,
        sellingPrice: typeof v.SellingModifier === 'number' ? v.SellingModifier : null,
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

function setCache(key: string, data: unknown) {
  if (productCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = productCache.keys().next().value;
    if (oldestKey) productCache.delete(oldestKey);
  }
  productCache.set(key, { data, expiresAt: Date.now() + CACHE_TTL_MS });
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/products/:productId', async (req: Request, res: Response) => {
    const productId = String(req.params.productId || '').trim();
    if (!/^\d{1,7}$/.test(productId)) {
      res.status(400).json({ error: 'Invalid product ID format.' });
      return;
    }

    const localeRaw = String(req.query.locale || 'en-US').trim();
    const currencyRaw = String(req.query.currency || 'INR').trim().toUpperCase();

    const locale = ALLOWED_LOCALES.has(localeRaw) ? localeRaw : 'en-US';
    const currency = ALLOWED_CURRENCIES.has(currencyRaw) ? currencyRaw : 'INR';

    const cacheKey = `${productId}:${locale}:${currency}`;
    const cached = productCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      res.setHeader('X-Cache', 'HIT');
      res.json(cached.data);
      return;
    }

    const upstreamUrl = `${ASTROVED_BASE_URL}/${encodeURIComponent(productId)}/${encodeURIComponent(locale)}/${encodeURIComponent(currency)}/1`;

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 9000);
      const upstreamRes = await fetch(upstreamUrl, {
        signal: controller.signal,
        headers: {
          Accept: 'application/json',
          'User-Agent': 'AstroVed-Temple-Portal/1.0',
        },
      });
      clearTimeout(timeout);

      if (!upstreamRes.ok) {
        res.status(upstreamRes.status === 404 ? 404 : 502).json({
          error: `Upstream service responded with status ${upstreamRes.status}.`,
        });
        return;
      }

      const raw = (await upstreamRes.json()) as Record<string, unknown>;
      if (!raw || typeof raw !== 'object' || !raw.ProductId) {
        res.status(404).json({ error: 'Product not found in AstroVed catalog.' });
        return;
      }

      const normalized = normalizeUpstreamProduct(raw, currency);
      setCache(cacheKey, normalized);
      res.setHeader('X-Cache', 'MISS');
      res.json(normalized);
    } catch (err) {
      const isAbort = err instanceof Error && err.name === 'AbortError';
      res.status(isAbort ? 504 : 502).json({
        error: isAbort
          ? 'AstroVed product service timed out. Please retry.'
          : 'Unable to reach AstroVed product service right now.',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir, { maxAge: '1h' }));
      app.get('*', (req: Request, res: Response) => {
        if (req.path.startsWith('/api/')) {
          res.status(404).json({ error: 'Endpoint not found.' });
          return;
        }
        const indexPath = path.resolve(distDir, 'index.html');
        if (indexPath.startsWith(distDir + path.sep) && fs.existsSync(indexPath)) {
          res.sendFile(indexPath);
        } else {
          res.status(404).send('Build not found.');
        }
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AstroVed Temple server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
