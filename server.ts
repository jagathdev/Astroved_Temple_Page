import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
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
const ALLOWED_CART_ORIGIN = 'https://www.astroved.com';
const CART_ADD_URL = `${ALLOWED_CART_ORIGIN}/Cart.aspx`;
const CART_FETCH_URL = `${ALLOWED_CART_ORIGIN}/mycartphp.aspx`;
const REMOTE_SHOPPING_CART_URL = `${ALLOWED_CART_ORIGIN}/shoppingcart.aspx`;
const CART_SESSION_COOKIE = 'av_cart_sid';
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

interface CartSessionEntry {
  upstreamCookies: Map<string, string>;
  syncedProducts: Array<{
    productId: number;
    productName: string;
    addedAt: string;
    confirmed: boolean;
  }>;
  expiresAt: number;
}

const CART_SESSION_TTL_MS = 24 * 60 * 60 * 1000;
const MAX_CART_SESSIONS = 500;
const ALLOWED_UPSTREAM_COOKIE_NAMES = new Set([
  'ASP.NET_SessionId',
  'currentculture',
  'currentcurrency',
  'currencysymbol',
]);
const cartSessions = new Map<string, CartSessionEntry>();

function parseRequestCookies(header: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) out[key] = val;
  }
  return out;
}

function getOrCreateCartSession(
  req: Request,
  res: Response,
  createIfMissing: boolean
): { sid: string; entry: CartSessionEntry | null } {
  const cookies = parseRequestCookies(req.headers.cookie);
  const existingSid = cookies[CART_SESSION_COOKIE];
  if (existingSid && /^[a-f0-9]{48}$/.test(existingSid)) {
    const found = cartSessions.get(existingSid);
    if (found && found.expiresAt > Date.now()) {
      found.expiresAt = Date.now() + CART_SESSION_TTL_MS;
      return { sid: existingSid, entry: found };
    }
  }
  if (!createIfMissing) return { sid: '', entry: null };

  if (cartSessions.size >= MAX_CART_SESSIONS) {
    const oldestKey = cartSessions.keys().next().value;
    if (oldestKey) cartSessions.delete(oldestKey);
  }
  const newSid = crypto.randomBytes(24).toString('hex');
  const entry: CartSessionEntry = {
    upstreamCookies: new Map(),
    syncedProducts: [],
    expiresAt: Date.now() + CART_SESSION_TTL_MS,
  };
  cartSessions.set(newSid, entry);
  res.setHeader(
    'Set-Cookie',
    `${CART_SESSION_COOKIE}=${newSid}; Path=/; Max-Age=86400; HttpOnly; Secure; SameSite=None; Partitioned`
  );
  return { sid: newSid, entry };
}

function extractSetCookies(headers: Headers): Array<[string, string]> {
  const rawList: string[] =
    typeof (headers as unknown as { getSetCookie?: () => string[] }).getSetCookie ===
    'function'
      ? (headers as unknown as { getSetCookie: () => string[] }).getSetCookie()
      : (() => {
          const single = headers.get('set-cookie');
          return single ? single.split(/,(?=\s*[^;=,\s]+=[^;,]+)/) : [];
        })();

  const parsed: Array<[string, string]> = [];
  for (const line of rawList) {
    const firstPart = line.split(';')[0] ?? '';
    const eqIdx = firstPart.indexOf('=');
    if (eqIdx <= 0) continue;
    const name = firstPart.slice(0, eqIdx).trim();
    const value = firstPart.slice(eqIdx + 1).trim();
    if (ALLOWED_UPSTREAM_COOKIE_NAMES.has(name) && value && !/[\r\n;]/.test(value)) {
      parsed.push([name, value]);
    }
  }
  return parsed;
}

function buildCookieHeader(jar: Map<string, string>, currency?: string): string {
  const merged = new Map(jar);
  if (currency && ALLOWED_CURRENCIES.has(currency)) {
    merged.set('currentcurrency', currency);
    merged.set('currencysymbol', currency === 'INR' ? 'Rs' : currency);
    merged.set('currentculture', 'en-US');
  }
  return Array.from(merged.entries())
    .map(([k, v]) => `${k}=${v}`)
    .join('; ');
}

function isSameOriginOrXhr(req: Request): boolean {
  const xhr = req.get('x-requested-with');
  if (xhr && xhr.toLowerCase() === 'xmlhttprequest') return true;
  const origin = req.get('origin');
  if (!origin) return false;
  const host = (req.get('x-forwarded-host') || req.get('host') || '').split(',')[0].trim();
  if (!host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function parseRemoteCartTotal(html: string): string {
  const match = html.match(/id=["']cart_lbltotal["'][^>]*>([\s\S]*?)<\/span>/i);
  return match ? stripHtml(match[1]).slice(0, 40) : '';
}

function buildSafeAddToCartUrl(productId: string, productName: string): string {
  const params = new URLSearchParams();
  params.set('id', productId);
  params.set('productName', productName);
  return `${CART_ADD_URL}?${params.toString()}`;
}

function sanitizeProductName(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/[\u0000-\u001F\u007F<>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 120);
}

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

  app.post('/api/cart/add', async (req: Request, res: Response) => {
    if (!isSameOriginOrXhr(req)) {
      res.status(403).json({ error: 'Cross-site request blocked.' });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;
    const productId = String(body.productId ?? '').trim();
    if (!/^\d{1,7}$/.test(productId)) {
      res.status(400).json({ error: 'Invalid product ID format.' });
      return;
    }

    const productName = sanitizeProductName(body.productName);
    const currencyRaw = String(body.currency ?? 'INR').trim().toUpperCase();
    const currency = ALLOWED_CURRENCIES.has(currencyRaw) ? currencyRaw : 'INR';

    const { entry } = getOrCreateCartSession(req, res, true);
    if (!entry) {
      res.status(500).json({ error: 'Unable to initialize cart session.' });
      return;
    }

    const addToCartUrl = buildSafeAddToCartUrl(productId, productName);

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 9000);
      const cookieHeader = buildCookieHeader(entry.upstreamCookies, currency);
      const upstreamRes = await fetch(addToCartUrl, {
        signal: controller.signal,
        headers: {
          Accept: 'text/html',
          'User-Agent': 'AstroVed-Temple-Portal/1.0',
          ...(cookieHeader ? { Cookie: cookieHeader } : {}),
        },
      });
      clearTimeout(timeout);

      for (const [k, v] of extractSetCookies(upstreamRes.headers)) {
        entry.upstreamCookies.set(k, v);
      }

      const html = await upstreamRes.text();
      const confirmed = /the item has been added to your cart/i.test(html);
      const numericId = Number(productId);

      entry.syncedProducts.push({
        productId: numericId,
        productName: productName || `Product #${productId}`,
        addedAt: new Date().toISOString(),
        confirmed,
      });
      if (entry.syncedProducts.length > 50) {
        entry.syncedProducts.splice(0, entry.syncedProducts.length - 50);
      }

      let remoteTotalText = '';
      try {
        const cartCtrl = new AbortController();
        const cartTimer = setTimeout(() => cartCtrl.abort(), 7000);
        const cartRes = await fetch(CART_FETCH_URL, {
          signal: cartCtrl.signal,
          headers: {
            Accept: 'text/html',
            'User-Agent': 'AstroVed-Temple-Portal/1.0',
            Cookie: buildCookieHeader(entry.upstreamCookies, currency),
          },
        });
        clearTimeout(cartTimer);
        if (cartRes.ok) {
          const cartHtml = await cartRes.text();
          remoteTotalText = parseRemoteCartTotal(cartHtml);
        }
      } catch {
        // Non-fatal: cart summary sync can be refreshed manually
      }

      res.json({
        ok: upstreamRes.ok,
        added: confirmed || upstreamRes.ok,
        message: confirmed
          ? 'The item has been added to your AstroVed cart.'
          : 'Request sent to AstroVed cart.',
        productId: numericId,
        productName,
        remoteTotalText,
        remoteCartUrl: REMOTE_SHOPPING_CART_URL,
        addToCartUrl,
        syncedProductsCount: entry.syncedProducts.length,
        syncedAt: new Date().toISOString(),
      });
    } catch (err) {
      const isAbort = err instanceof Error && err.name === 'AbortError';
      res.status(isAbort ? 504 : 502).json({
        error: isAbort
          ? 'AstroVed cart service timed out. Please retry.'
          : 'Unable to reach AstroVed cart service right now.',
        addToCartUrl,
        remoteCartUrl: REMOTE_SHOPPING_CART_URL,
      });
    }
  });

  app.get('/api/cart', async (req: Request, res: Response) => {
    const currencyRaw = String(req.query.currency || 'INR').trim().toUpperCase();
    const currency = ALLOWED_CURRENCIES.has(currencyRaw) ? currencyRaw : 'INR';
    const { entry } = getOrCreateCartSession(req, res, false);
    const cookieHeader = entry ? buildCookieHeader(entry.upstreamCookies, currency) : '';

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 9000);
      const upstreamRes = await fetch(CART_FETCH_URL, {
        signal: controller.signal,
        headers: {
          Accept: 'text/html',
          'User-Agent': 'AstroVed-Temple-Portal/1.0',
          ...(cookieHeader ? { Cookie: cookieHeader } : {}),
        },
      });
      clearTimeout(timeout);

      if (entry) {
        for (const [k, v] of extractSetCookies(upstreamRes.headers)) {
          entry.upstreamCookies.set(k, v);
        }
      }

      const html = await upstreamRes.text();
      const remoteTotalText = parseRemoteCartTotal(html);

      res.json({
        ok: upstreamRes.ok,
        upstreamReachable: upstreamRes.ok,
        remoteTotalText,
        remoteCartUrl: REMOTE_SHOPPING_CART_URL,
        syncedProducts: entry ? entry.syncedProducts : [],
        syncedProductsCount: entry ? entry.syncedProducts.length : 0,
        syncedAt: new Date().toISOString(),
      });
    } catch (err) {
      const isAbort = err instanceof Error && err.name === 'AbortError';
      res.status(isAbort ? 504 : 502).json({
        ok: false,
        upstreamReachable: false,
        remoteTotalText: '',
        remoteCartUrl: REMOTE_SHOPPING_CART_URL,
        syncedProducts: entry ? entry.syncedProducts : [],
        syncedProductsCount: entry ? entry.syncedProducts.length : 0,
        error: isAbort
          ? 'AstroVed cart lookup timed out.'
          : 'Unable to reach AstroVed cart service right now.',
      });
    }
  });

  app.delete('/api/cart/session', (req: Request, res: Response) => {
    if (!isSameOriginOrXhr(req)) {
      res.status(403).json({ error: 'Cross-site request blocked.' });
      return;
    }
    const { sid } = getOrCreateCartSession(req, res, false);
    if (sid) {
      cartSessions.delete(sid);
    }
    res.json({ ok: true });
  });

  const publicDir = path.resolve(__dirname, 'public');
  if (fs.existsSync(path.join(publicDir, 'assets'))) {
    app.use('/assets', express.static(path.join(publicDir, 'assets'), { maxAge: '1h' }));
    app.use('/temple/assets', express.static(path.join(publicDir, 'assets'), { maxAge: '1h' }));
  }

  app.get('/', (_req: Request, res: Response) => {
    res.redirect(302, '/temple/');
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
      app.use('/temple', express.static(distDir, { maxAge: '1h' }));
      app.use(express.static(distDir, { maxAge: '1h' }));
      app.get(['/temple', '/temple/*'], (req: Request, res: Response) => {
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
      app.get('*', (req: Request, res: Response) => {
        if (req.path.startsWith('/api/')) {
          res.status(404).json({ error: 'Endpoint not found.' });
          return;
        }
        res.redirect(302, '/temple/');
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
