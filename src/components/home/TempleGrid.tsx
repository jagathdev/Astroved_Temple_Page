import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Droplets,
  Flame,
  Landmark,
  Search,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { getAstroVedTempleImage, getTempleArtwork } from '../../config/assets';
import { CURRENCY_OPTIONS } from '../../config/productConfig';
import { TEMPLE_TRADITIONS } from '../../config/templeConfig';
import { useCurrency } from '../../context/CurrencyContext';
import { filterTemples } from '../../services/templeService';
import type { TempleTradition } from '../../types/temple';
import { Container } from '../common/Container';
import { SacredImage } from '../common/SacredImage';
import { LotusEmblem } from '../common/TempleOrnaments';

type ServiceFilter = 'all' | 'abhishekam' | 'homa' | 'pooja' | 'special';

const SERVICE_TABS: Array<{
  key: ServiceFilter;
  label: string;
  icon: typeof Landmark;
}> = [
  { key: 'all', label: 'All Temples', icon: Landmark },
  { key: 'abhishekam', label: 'Abhishekam', icon: Droplets },
  { key: 'homa', label: 'Homa', icon: Flame },
  { key: 'pooja', label: 'Pooja', icon: Sparkles },
  { key: 'special', label: 'Special Temples', icon: Star },
];

const PAGE_SIZE = 10;

export function TempleGrid({
  initialShowAll = false,
  id = 'explore-temples',
}: {
  initialShowAll?: boolean;
  id?: string;
}) {
  const { currency, setCurrency } = useCurrency();
  const [query, setQuery] = useState('');
  const [tradition, setTradition] = useState<'All' | TempleTradition>('All');
  const [serviceFilter, setServiceFilter] = useState<ServiceFilter>('all');
  const [visibleCount, setVisibleCount] = useState(initialShowAll ? 49 : PAGE_SIZE);

  const filtered = useMemo(() => {
    const base = filterTemples({
      query,
      tradition,
      sort: 'featured',
    });
    if (serviceFilter === 'special') {
      return base.filter((t) => t.featured || t.hasVerifiedDirectApi);
    }
    return base;
  }, [query, tradition, serviceFilter]);

  const displayed = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleReset = () => {
    setQuery('');
    setTradition('All');
    setServiceFilter('all');
    setVisibleCount(initialShowAll ? 49 : PAGE_SIZE);
  };

  return (
    <section id={id} className="py-12 lg:py-16 parchment-bg">
      <Container>
        {/* Ornate scalloped parchment sanctuary card matching Image 1 */}
        <div className="relative rounded-[28px] border-2 border-[#DEC07D] dark:border-[#E5B95E]/40 bg-[#FFF7E6] dark:bg-[#36285C] px-4 sm:px-7 lg:px-9 pt-12 pb-10 shadow-[0_18px_45px_-22px_rgba(110,64,18,0.28)]">
          {/* Lotus-flanked elevated plaque header */}
          <div className="absolute -top-6 inset-x-0 flex justify-center px-4">
            <div className="inline-flex items-center gap-3 rounded-full border-2 border-[#DFB96E] bg-[#FFF8EA] dark:bg-[#41316B] px-6 sm:px-9 py-2 shadow-md">
              <LotusEmblem className="h-6 w-8" />
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-bold text-[#7E0D1B] dark:text-[#F5D88A] whitespace-nowrap">
                Our 49 Temples
              </h2>
              <LotusEmblem className="h-6 w-8" />
            </div>
          </div>

          {/* Interactive rounded pill category filter bar matching Image 1 */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            {SERVICE_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = serviceFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setServiceFilter(tab.key);
                    setVisibleCount(initialShowAll ? 49 : PAGE_SIZE);
                  }}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs sm:text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'crimson-cta-gradient text-white'
                      : 'bg-white dark:bg-[#463473] text-[#5B1A1F] dark:text-[#FFF6E5] border border-[#E2C282] dark:border-[#E5B95E]/30 hover:border-[#7E0D1B] dark:hover:border-[#F5D88A]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Search + Tradition + Currency controls */}
          <div className="flex flex-col md:flex-row gap-3 mb-7 max-w-4xl mx-auto">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8D6538] dark:text-[#D5C3E8]" />
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(initialShowAll ? 49 : PAGE_SIZE);
                }}
                placeholder="Search any of 49 temples or deities…"
                className="w-full h-10 rounded-full border border-[#DEC07D] dark:border-[#E5B95E]/30 bg-white dark:bg-[#463473] pl-10 pr-9 text-sm text-[#261B16] dark:text-[#FFF6E5] placeholder:text-[#8E7768] dark:placeholder:text-[#C8B9E0]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8D6538] hover:text-[#7E0D1B]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <select
              aria-label="Filter by tradition"
              value={tradition}
              onChange={(e) => {
                setTradition(e.target.value as 'All' | TempleTradition);
                setVisibleCount(initialShowAll ? 49 : PAGE_SIZE);
              }}
              className="h-10 rounded-full border border-[#DEC07D] dark:border-[#E5B95E]/30 bg-white dark:bg-[#463473] px-4 text-xs font-semibold text-[#261B16] dark:text-[#FFF6E5] cursor-pointer"
            >
              {TEMPLE_TRADITIONS.map((item) => (
                <option key={item} value={item}>
                  {item === 'All' ? 'All Traditions' : item}
                </option>
              ))}
            </select>

            <select
              aria-label="Select currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as typeof currency)}
              className="h-10 rounded-full border border-[#DEC07D] dark:border-[#E5B95E]/30 bg-white dark:bg-[#463473] px-4 text-xs font-semibold text-[#261B16] dark:text-[#FFF6E5] cursor-pointer"
            >
              {CURRENCY_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* 5-Column Desktop Temple Grid matching Image 1 */}
          {displayed.length === 0 ? (
            <div className="py-14 text-center">
              <p className="font-display text-2xl font-bold text-[#7E0D1B] dark:text-[#F0CB78]">
                No temples match your search
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-4 inline-flex min-h-[42px] items-center rounded-full crimson-cta-gradient px-6 text-xs font-semibold text-white cursor-pointer"
              >
                Show All 49 Temples
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
              {displayed.map((temple) => (
                <motion.article
                  key={temple.slug}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.25 }}
                  className="group"
                >
                  <Link
                    to={`/temple/${temple.slug}`}
                    className="flex h-full flex-col overflow-hidden rounded-2xl border-2 border-[#D7A950] dark:border-[#E5B95E]/40 bg-[#FFFBF2] dark:bg-[#41316B] temple-card-shadow transition-transform duration-200 hover:-translate-y-1"
                  >
                    <div className="aspect-[1.18/1] w-full overflow-hidden bg-[#5B3520] dark:bg-[#4F3B82] p-1.5 pb-0">
                      <div className="h-full w-full overflow-hidden rounded-xl border border-[#E6C57D]/60">
                        <SacredImage
                          src={getAstroVedTempleImage(temple.slug)}
                          fallbackSrc={getTempleArtwork(temple.slug, temple.imageKey)}
                          alt={temple.name}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>
                    </div>

                    <div className="flex flex-1 items-center justify-between gap-2 px-3 py-3">
                      <div className="min-w-0">
                        <h3 className="text-[13px] font-bold leading-snug text-[#7E0D1B] dark:text-[#F5D88A] line-clamp-2">
                          {temple.name}
                        </h3>
                        <p className="mt-0.5 text-[11px] font-medium text-[#5A4236] dark:text-[#E2D4F5] truncate">
                          {temple.hasVerifiedDirectApi
                            ? 'Live API Pricing'
                            : temple.tradition}
                        </p>
                      </div>
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full crimson-cta-gradient text-white transition-transform group-hover:translate-x-0.5">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}

          {/* Centered View All / Load More Crimson Pill Button matching Image 1 */}
          <div className="mt-9 flex flex-col items-center gap-2">
            <p className="text-xs text-[#6E5546] dark:text-[#BFAFD1] tabular-nums">
              Showing {displayed.length} of {filtered.length} temples
            </p>
            {hasMore ? (
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => Math.min(prev + 15, filtered.length))}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full crimson-cta-gradient px-8 py-2.5 text-sm font-semibold text-white cursor-pointer transition-transform hover:scale-[1.03]"
              >
                View All {filtered.length} Temples
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              visibleCount > PAGE_SIZE &&
              !initialShowAll && (
                <button
                  type="button"
                  onClick={() => setVisibleCount(PAGE_SIZE)}
                  className="text-xs font-semibold text-[#7E0D1B] dark:text-[#F0CB78] hover:underline cursor-pointer"
                >
                  Show fewer temples
                </button>
              )
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
