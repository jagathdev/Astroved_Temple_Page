import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getAstroVedTempleImage, getTempleArtwork } from '../../config/assets';
import { ALL_TEMPLES } from '../../config/templeConfig';
import { Container } from '../common/Container';
import { SacredImage } from '../common/SacredImage';
import {
  FallingPetalsOverlay,
  LotusEmblem,
  TempleCardCrest,
} from '../common/TempleOrnaments';

const PAGE_SIZE = 10;

export function TempleGrid({
  initialShowAll = false,
  id = 'explore-temples',
}: {
  initialShowAll?: boolean;
  id?: string;
}) {
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(initialShowAll);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_TEMPLES;
    return ALL_TEMPLES.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.deity.toLowerCase().includes(q)
    );
  }, [query]);

  const displayed =
    showAll || query.trim().length > 0
      ? filtered
      : filtered.slice(0, PAGE_SIZE);

  return (
    <section id={id} className="py-10 lg:py-14 parchment-bg">
      <Container className="px-2.5 sm:px-6 lg:px-8">
        <div className="relative rounded-[24px] sm:rounded-[28px] border-2 border-[#DEC07D] dark:border-[#F6CB6B]/40 bg-[#FFF7E6] dark:bg-[#135B6B] px-2.5 sm:px-7 lg:px-9 pt-12 pb-10 shadow-[0_18px_45px_-22px_rgba(110,64,18,0.28)]">
          <div className="absolute -top-6 inset-x-0 flex justify-center px-4">
            <div className="inline-flex items-center gap-2.5 sm:gap-3 rounded-full border-2 border-[#DFB96E] bg-[#FFF8EA] dark:bg-[#196B7D] px-5 sm:px-9 py-2 shadow-md">
              <LotusEmblem className="h-5 w-7 sm:h-6 sm:w-8" />
              <h2 className="font-display text-xl sm:text-3xl lg:text-[2.15rem] font-bold text-[#7E0D1B] dark:text-[#F5D88A] whitespace-nowrap">
                Our 49 Temples
              </h2>
              <LotusEmblem className="h-5 w-7 sm:h-6 sm:w-8" />
            </div>
          </div>

          {/* Search input ONLY — no filter pills or dropdowns */}
          <div className="max-w-lg mx-auto mb-7">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8E1A26] dark:text-[#F6CB6B]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any of 49 temples or deities..."
                aria-label="Search temples"
                className="w-full h-11 rounded-full border-2 border-[#E5BC64] dark:border-[#F6CB6B]/45 bg-white dark:bg-[#196B7D] pl-10 pr-10 text-sm text-[#261B16] dark:text-[#FFF6E5] placeholder:text-[#8E7768] dark:placeholder:text-[#B5DDE5] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F4C863]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8D6538] hover:text-[#7E0D1B] dark:text-[#D4EEF3] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {displayed.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-display text-xl sm:text-2xl font-bold text-[#7E0D1B] dark:text-[#F0CB78]">
                No temples match “{query}”
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 inline-flex min-h-[42px] items-center rounded-full crimson-cta-gradient px-6 text-xs font-semibold text-white cursor-pointer"
              >
                Show All 49 Temples
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 sm:gap-5">
              {displayed.map((temple) => (
                <motion.article
                  key={temple.slug}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.24 }}
                  className="group min-w-0"
                >
                  <Link
                    to={`/${temple.slug}`}
                    className="flex h-full flex-col items-center transition-transform duration-300 group-hover:-translate-y-1"
                  >
                    <div className="w-[82%] -mb-0.5 sm:-mb-1 relative z-10">
                      <TempleCardCrest className="w-full h-5 sm:h-7 drop-shadow-sm" />
                    </div>
                    <div className="relative w-full overflow-hidden rounded-t-[54px] sm:rounded-t-[86px] rounded-b-xl sm:rounded-b-2xl border-[1.5px] sm:border-2 border-[#D69E3A] dark:border-[#F6CB6B]/85 bg-gradient-to-b from-[#FFE6A3] via-[#D89F3C] to-[#9E6A1A] p-1 sm:p-1.5 pb-0 shadow-[0_10px_22px_-12px_rgba(92,50,12,0.34)]">
                      <FallingPetalsOverlay />
                      <div className="relative aspect-[1/1.05] w-full overflow-hidden rounded-t-[48px] sm:rounded-t-[78px] rounded-b-lg sm:rounded-b-xl border border-[#FFF5D8]/90 bg-[#3C2416] dark:bg-[#0D4A58]">
                        <SacredImage
                          src={getAstroVedTempleImage(temple.slug)}
                          fallbackSrc={getTempleArtwork(temple.slug, temple.imageKey)}
                          alt={temple.name}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-107"
                        />
                      </div>

                      <div className="relative -mx-1 sm:-mx-1.5 mt-1 sm:mt-1.5 bg-[#FFFDF8] dark:bg-[#196B7D] border-t-[1.5px] sm:border-t-2 border-[#E5BC64] dark:border-[#F6CB6B]/70 px-2 py-2 sm:px-3.5 sm:py-3 flex items-center justify-between gap-1.5 sm:gap-2">
                        <h3 className="min-w-0 font-display text-[12px] min-[380px]:text-[13px] sm:text-[15px] font-semibold leading-tight text-[#8E1A26] dark:text-[#FFF9EE] group-hover:text-[#B02434] dark:group-hover:text-[#FFE08A] transition-colors line-clamp-2">
                          {temple.name}
                        </h3>
                        <span className="inline-flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-full crimson-cta-gradient dark:bg-none dark:bg-[#F6CB6B] text-white dark:text-[#0B3A46] transition-transform group-hover:translate-x-0.5">
                          <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}

          {!query.trim() && filtered.length > PAGE_SIZE && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full crimson-cta-gradient px-8 py-2.5 text-sm font-semibold text-white cursor-pointer transition-transform hover:scale-[1.03]"
              >
                <span>{showAll ? 'Show Featured' : `Explore All  Temples`}</span>
                <ArrowRight className={`h-4 w-4 transition-transform ${showAll ? '-rotate-90' : ''}`} />
              </button>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
