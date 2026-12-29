import { ALL_TEMPLES } from '../config/templeConfig';
import type { Temple, TempleTradition } from '../types/temple';

const SLUG_ALIASES: Record<string, string> = {
  'kethu-bhagavan-temple': 'ketu',
  'ketu-temple': 'ketu',
  'lakshmi-narayana': 'lakshmi-narayan',
  'vyasa-draupathi': 'vyasa-draupadi',
  'vyasa-draupathi-temple': 'vyasa-draupadi',
};

export function getAllTemples(): Temple[] {
  return ALL_TEMPLES;
}

export function getTempleBySlug(slug: string): Temple | undefined {
  const normalized = slug.trim().toLowerCase();
  const canonical = SLUG_ALIASES[normalized] ?? normalized;
  return ALL_TEMPLES.find((t) => t.slug === canonical);
}

export function filterTemples(params: {
  query?: string;
  tradition?: 'All' | TempleTradition;
  sort?: 'featured' | 'name-asc' | 'name-desc' | 'live-api';
}): Temple[] {
  const q = (params.query ?? '').trim().toLowerCase();
  const tradition = params.tradition ?? 'All';
  const sort = params.sort ?? 'featured';

  let filtered = ALL_TEMPLES.filter((temple) => {
    const matchesTradition =
      tradition === 'All' || temple.tradition === tradition;
    if (!matchesTradition) return false;
    if (!q) return true;
    return (
      temple.name.toLowerCase().includes(q) ||
      temple.deity.toLowerCase().includes(q) ||
      temple.tradition.toLowerCase().includes(q) ||
      temple.location.toLowerCase().includes(q) ||
      temple.shortDescription.toLowerCase().includes(q)
    );
  });

  if (sort === 'name-asc') {
    filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === 'name-desc') {
    filtered = [...filtered].sort((a, b) => b.name.localeCompare(a.name));
  } else if (sort === 'live-api') {
    filtered = [...filtered].sort(
      (a, b) => Number(b.hasVerifiedDirectApi) - Number(a.hasVerifiedDirectApi)
    );
  } else {
    filtered = [...filtered].sort((a, b) => {
      if (a.hasVerifiedDirectApi !== b.hasVerifiedDirectApi) {
        return Number(b.hasVerifiedDirectApi) - Number(a.hasVerifiedDirectApi);
      }
      if (Boolean(a.featured) !== Boolean(b.featured)) {
        return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      }
      return 0;
    });
  }

  return filtered;
}
