import type { CurrencyMeta } from '../types/cart';
import type { RitualCategory } from '../types/product';
import { GENERATED_ASSETS } from './assets';

/**
 * Verified live AstroVed Product IDs.
 * Inspected directly from webservice.astroved.com/api/product/GetProductsByProductId:
 * - 66175 → Ketu Abhishekam (8 offering types × 10 durations)
 * - 99    → Ketu Pooja (11 duration options)
 * - 59    → Ketu Fire Lab / Homa (5 frequency options with discounted selling prices)
 * - 65453 → Lakshmi Narayana Abhishekam (8 offering types × 10 durations)
 * - 65449 → Lakshmi Narayana Pooja (10 duration options)
 * - 72    → Lakshmi Narayana Fire Lab / Homa (5 frequency options with discounted selling prices)
 */
export const VERIFIED_PRODUCT_IDS = {
  ketu: {
    abhishekam: [66175],
    pooja: [99],
    homa: [59],
    special: [66175, 59],
  },
  lakshmiNarayana: {
    abhishekam: [65453],
    pooja: [65449],
    homa: [72],
    special: [65453, 72],
  },
} as const;

export const GLOBAL_RITUAL_PRODUCT_IDS: Record<RitualCategory, number[]> = {
  abhishekam: [66175, 65453],
  homa: [59, 72],
  pooja: [99, 65449],
  special: [59, 72, 66175, 65453, 99, 65449],
};

export const RITUAL_CATEGORY_META: Array<{
  key: RitualCategory;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}> = [
  {
    key: 'abhishekam',
    title: 'Abhishekam',
    subtitle: 'Sacred Hydration Rituals',
    description:
      'Eight auspicious offerings including milk, honey, rose water, and sandalwood paste bathed over consecrated deities.',
    image: GENERATED_ASSETS.categoryAbhishekam,
  },
  {
    key: 'homa',
    title: 'Homa',
    subtitle: 'Vedic Fire Labs',
    description:
      'Traditional sacred fire ceremonies invoking planetary harmony, obstacle removal, and enduring abundance.',
    image: GENERATED_ASSETS.categoryHoma,
  },
  {
    key: 'pooja',
    title: 'Pooja',
    subtitle: 'Daily Archana & Offerings',
    description:
      'Dedicated Vedic prayers performed on your behalf across 7 to 365 days at consecrated temple sanctums.',
    image: GENERATED_ASSETS.categoryPooja,
  },
  {
    key: 'special',
    title: 'Special Services',
    subtitle: 'Combined Temple Remedies',
    description:
      'Curated multi-ritual packages pairing fire labs with extended hydration ceremonies for milestone prayers.',
    image: GENERATED_ASSETS.categorySpecial,
  },
];

export const CURRENCY_OPTIONS: CurrencyMeta[] = [
  { code: 'INR', label: 'INR (₹)', symbol: '₹' },
  { code: 'USD', label: 'USD ($)', symbol: 'US $' },
  { code: 'EUR', label: 'EUR (€)', symbol: '€' },
  { code: 'GBP', label: 'GBP (£)', symbol: '£' },
  { code: 'SGD', label: 'SGD (S$)', symbol: 'S$' },
];
