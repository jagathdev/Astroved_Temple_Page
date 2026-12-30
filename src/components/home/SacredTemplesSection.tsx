'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import Link from 'next/link';
import type { HomeTempleItem } from '../../config/homeTemples';
import { Container } from '../common/Container';
import { SacredImage } from '../common/SacredImage';
import {
  FallingPetalsOverlay,
  GoldFlourish,
  TempleCardCrest,
} from '../common/TempleOrnaments';

interface SacredTemplesSectionProps {
  temples: HomeTempleItem[];
  totalCount: number;
  searchInput: string;
  showAll: boolean;
  onSearchChange: (value: string) => void;
  onToggleShowAll: () => void;
}

export function SacredTemplesSection({
  temples,
  totalCount,
  searchInput,
  showAll,
  onSearchChange,
  onToggleShowAll,
}: SacredTemplesSectionProps) {
  const query = searchInput.trim();

  return (
    <section
      id="our-sacred-temples"
      className="py-8 lg:py-10 parchment-bg scroll-mt-4"
    >
      <Container className="px-2.5 sm:px-6 lg:px-8">
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            <GoldFlourish className="hidden sm:block h-5 w-12" />
            <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#8E1A26] dark:text-[#FFE08A] text-balance">
              {showAll || query ? 'All Sacred Temples' : 'Our Sacred Temples'}
            </h2>
            <GoldFlourish className="hidden sm:block h-5 w-12" flip />
          </div>
          <p className="mt-1.5 text-xs sm:text-base font-medium text-[#5A3F31] dark:text-[#D8F2F7]">
            AstroVed Temple Services
          </p>
        </div>

        {/* Search input */}
        <div className="max-w-md mx-auto mb-7 sm:mb-9">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8E1A26] dark:text-[#F6CB6B]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search any temple..."
              aria-label="Filter temples by name"
              className="w-full h-11 rounded-full border-2 border-[#E5BC64] dark:border-[#F6CB6B]/55 bg-white dark:bg-[#196B7D] pl-10 pr-10 text-sm text-[#2B1B14] dark:text-[#FFF9EE] placeholder:text-[#866B5A] dark:placeholder:text-[#B9DEE6] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F4C863]"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#866B5A] hover:text-[#8E1A26] dark:text-[#D4EEF3] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {temples.length === 0 ? (
          <div className="rounded-3xl border-2 border-[#E5BC64] bg-white dark:bg-[#196B7D] py-12 px-6 text-center shadow-sm">
            <p className="font-display text-xl sm:text-2xl font-bold text-[#8E1A26] dark:text-[#FFE08A]">
              No temples found for “{searchInput}”
            </p>
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="mt-5 inline-flex min-h-[44px] items-center rounded-full crimson-cta-gradient px-6 text-sm font-semibold text-white cursor-pointer"
            >
              Show Featured Temples
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 sm:gap-5 lg:gap-6">
            {temples.map((temple) => (
              <motion.article
                key={temple.slug}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.25 }}
                className="group relative min-w-0"
              >
                <Link
                  href={`/${temple.slug}`}
                  className="flex h-full flex-col items-center transition-transform duration-300 ease-out group-hover:-translate-y-1.5"
                >
                  {/* Miniature Golden Temple Gopuram Kalasam Crest */}
                  <div className="w-[82%] -mb-0.5 sm:-mb-1 relative z-10 transition-transform duration-300 group-hover:scale-105">
                    <TempleCardCrest className="w-full h-5 sm:h-7 drop-shadow-sm" />
                  </div>

                  {/* Stepped Rectangular Hindu Temple Roof Lintel */}
                  <div className="w-[78%] h-1.5 rounded-t-sm bg-gradient-to-r from-[#8E1A26] via-[#F2C96B] to-[#8E1A26] relative z-10" />

                  {/* Carved Rectangular Hindu Sanctum Mandapam Frame */}
                  <div className="relative w-full flex flex-1 flex-col overflow-hidden rounded-t-sm rounded-b-lg border-[1.5px] sm:border-2 border-[#D69E3A] bg-gradient-to-b from-[#FFE6A3] via-[#D89F3C] to-[#9E6A1A] p-1 sm:p-1.5 pb-0 shadow-[0_10px_24px_-12px_rgba(92,50,12,0.34)] group-hover:shadow-[0_18px_36px_-12px_rgba(208,152,40,0.58)] transition-shadow duration-300">
                    <FallingPetalsOverlay />

                    <div
                      className="shrine-shimmer pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent z-10"
                      aria-hidden="true"
                    />

                    <div className="relative aspect-[1/1.05] w-full overflow-hidden rounded-sm border border-[#FFF5D8]/90 bg-[#3C2416]">
                      <SacredImage
                        src={temple.imageUrl}
                        fallbackSrc={temple.fallbackImage}
                        alt={temple.name}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3B1E10]/35 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-300"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Carved Base Plaque — Full Temple Name in 2 lines + Arrow */}
                    <div className="relative mt-1 sm:mt-1.5 -mx-1 sm:-mx-1.5 flex-1 bg-[#FFFDF8] dark:bg-[#196B7D] border-t-[1.5px] sm:border-t-2 border-[#E5BC64] dark:border-[#F6CB6B]/70 px-2 py-2 sm:px-2.5 sm:py-3 flex items-center justify-between gap-1.5 sm:gap-2 transition-colors duration-300 group-hover:bg-[#FFF5DC] dark:group-hover:bg-[#217C90]">
                      <h3 className="min-w-0 flex-1 text-center font-display text-[11px] min-[380px]:text-[12px] sm:text-[13.5px] font-semibold leading-tight tracking-[-0.01em] text-[#7E1420] dark:text-[#FFF9EE] group-hover:text-[#A81F2F] dark:group-hover:text-[#FFE08A] transition-colors">
                        {temple.name}
                      </h3>
                      <span className="inline-flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-full crimson-cta-gradient dark:bg-none dark:bg-[#F6CB6B] text-white dark:text-[#0B3A46] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:scale-105">
                        <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        )}

        {/* In-Place Toggle Button: 10 Featured <-> All 49 Temples */}
        {!query && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={onToggleShowAll}
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full gold-cta-gradient px-9 py-3 text-sm sm:text-base font-bold text-[#3B180E] whitespace-nowrap cursor-pointer transition-transform hover:scale-[1.03]"
            >
              <span>
                {showAll ? 'Show Featured Temples' : `Explore All Temples`}
              </span>
              <ArrowRight
                className={`h-4 w-4 transition-transform duration-200 ${showAll ? '-rotate-90' : ''
                  }`}
              />
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
