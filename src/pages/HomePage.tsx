import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  PILLAR_ASSETS,
  getAstroVedTempleImage,
  getTempleArtwork,
} from '../config/assets';
import { ALL_TEMPLES } from '../config/templeConfig';
import { Container } from '../components/common/Container';
import { SacredImage } from '../components/common/SacredImage';
import {
  GoldFlourish,
  HangingBell,
  OmEmblem,
  OrnamentalDivider,
  TrustBar,
} from '../components/common/TempleOrnaments';

export function HomePage() {
  const [searchInput, setSearchInput] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');

  const filteredTemples = useMemo(() => {
    const q = (appliedQuery || searchInput).trim().toLowerCase();
    if (!q) return ALL_TEMPLES;
    return ALL_TEMPLES.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.deity.toLowerCase().includes(q)
    );
  }, [searchInput, appliedQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedQuery(searchInput.trim());
    document
      .getElementById('our-sacred-temples')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="parchment-bg">
      {/* Hero Banner matching Image 7 (image_5cef2a8e.png): Arch Deity Left + Om AstroVed Temple + ONLY Search Input & Button */}
      <section className="relative pt-[64px] sky-hero-light overflow-hidden border-b-2 border-[#E0BE78]/70 dark:border-[#E5B95E]/35">
        <HangingBell className="pointer-events-none hidden sm:block absolute left-3 top-[60px] w-10 h-22 drop-shadow-md z-10" />
        <HangingBell className="pointer-events-none hidden sm:block absolute right-3 top-[60px] w-10 h-22 drop-shadow-md z-10" />

        <Container className="relative z-10 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Ornate Deity Arch Artwork */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="w-full max-w-[330px] rounded-t-[170px] rounded-b-2xl border-[3px] border-[#D4A246] bg-gradient-to-b from-[#F8DC91] via-[#C8943A] to-[#8F5F18] p-2 shadow-[0_20px_44px_-16px_rgba(95,52,14,0.42)]">
                <div className="aspect-[3/3.2] w-full overflow-hidden rounded-t-[158px] rounded-b-xl border border-[#FFF2CF]/70 bg-[#3B2618]">
                  <SacredImage
                    src={PILLAR_ASSETS.bhairavaHeroArch}
                    alt="Sacred Kala Bhairava shrine arch"
                    loading="eager"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </motion.div>

            {/* Right Centered Title + ONLY Search Input & Button */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="lg:col-span-7 flex flex-col items-center text-center"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="h-px w-10 bg-[#C8943A]" aria-hidden="true" />
                <OmEmblem className="h-11 w-11" />
                <span className="h-px w-10 bg-[#C8943A]" aria-hidden="true" />
              </div>

              <h1 className="font-display text-[clamp(2.8rem,5.4vw,4.5rem)] font-bold leading-[1.02] text-[#7E0D1B] dark:text-[#F6D585]">
                AstroVed Temple
              </h1>

              <OrnamentalDivider className="my-3 w-full max-w-[260px]" />

              <p className="font-display italic text-xl sm:text-2xl lg:text-[1.7rem] font-semibold text-[#3C221A] dark:text-[#FFF6E5] leading-snug text-balance">
                Experience the Divine. Embrace the Sacred.
              </p>

              {/* Homepage ONLY Search Box + Search Button */}
              <form
                onSubmit={handleSearchSubmit}
                className="mt-7 w-full max-w-md"
                role="search"
                aria-label="Search for a sacred temple"
              >
                <div className="relative flex items-center rounded-full border-2 border-[#D4A246] bg-[#FFFBF2] dark:bg-[#3B2B63] shadow-[0_10px_28px_-12px_rgba(126,13,27,0.3)] p-1.5">
                  <Search
                    className="ml-3 h-4 w-4 shrink-0 text-[#7E0D1B] dark:text-[#F5D88A]"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => {
                      setSearchInput(e.target.value);
                      if (!e.target.value) setAppliedQuery('');
                    }}
                    placeholder="Search for Temple..."
                    className="w-full bg-transparent px-3 py-2 text-sm text-[#2B1A13] dark:text-[#FFF6E5] placeholder:text-[#7E6556] dark:placeholder:text-[#D9CBEF] focus:outline-none"
                  />
                  {searchInput && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchInput('');
                        setAppliedQuery('');
                      }}
                      aria-label="Clear search"
                      className="p-1.5 text-[#7E6556] hover:text-[#7E0D1B] dark:text-[#D9CBEF] dark:hover:text-[#F5D88A] cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="submit"
                    aria-label="Search temples"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full crimson-cta-gradient px-5 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer transition-transform hover:scale-[1.03]"
                  >
                    <Search className="h-3.5 w-3.5" />
                    <span>Search</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </Container>

        {/* Curved scalloped cream transition into the 49 temples grid */}
        <div className="relative h-7 w-full overflow-hidden" aria-hidden="true">
          <div className="absolute inset-x-[-6%] top-1.5 h-16 rounded-t-[100%] bg-[#FCF3E0] dark:bg-[#2B1F4A] border-t-2 border-[#E0BE78]/70 dark:border-[#E5B95E]/35" />
        </div>
      </section>

      {/* Our Sacred Temples Grid — ONLY Temple Name + Authentic AstroVed Image */}
      <section id="our-sacred-temples" className="py-10 lg:py-12 parchment-bg">
        <Container>
          <div className="text-center mb-9">
            <div className="flex items-center justify-center gap-3">
              <GoldFlourish className="hidden sm:block h-5 w-11" />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#7E0D1B] dark:text-[#F5D88A]">
                Our Sacred Temples
              </h2>
              <GoldFlourish className="hidden sm:block h-5 w-11" flip />
            </div>
            <p className="mt-1.5 text-sm font-medium text-[#4A3224] dark:text-[#E5D8F5]">
              AstroVed Temple Services
            </p>
          </div>

          {filteredTemples.length === 0 ? (
            <div className="rounded-2xl border-2 border-[#DEC07D] dark:border-[#E5B95E]/35 bg-[#FFF8EA] dark:bg-[#3B2B63] py-14 px-6 text-center">
              <p className="font-display text-2xl font-bold text-[#7E0D1B] dark:text-[#F5D88A]">
                No temples found for “{searchInput}”
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchInput('');
                  setAppliedQuery('');
                }}
                className="mt-5 inline-flex min-h-[42px] items-center rounded-full crimson-cta-gradient px-6 text-xs font-semibold text-white cursor-pointer"
              >
                Show All 49 Temples
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
              {filteredTemples.map((temple) => (
                <motion.article
                  key={temple.slug}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.24 }}
                  className="group"
                >
                  <Link
                    to={`/temple/${temple.slug}`}
                    className="flex h-full flex-col items-center"
                  >
                    {/* Golden Arched Shrine Portrait Frame matching Image 7 */}
                    <div className="w-full rounded-t-[999px] rounded-b-lg border-2 border-[#D4A246] dark:border-[#E5B95E]/70 bg-gradient-to-b from-[#F5D88A] to-[#C8943A] p-1.5 shadow-md transition-transform duration-200 group-hover:-translate-y-1">
                      <div className="aspect-[1/1.05] w-full overflow-hidden rounded-t-[999px] rounded-b-md border border-[#FFF4D6]/80 bg-[#4A2F1D] dark:bg-[#493678]">
                        <SacredImage
                          src={getAstroVedTempleImage(temple.slug)}
                          fallbackSrc={getTempleArtwork(temple.slug, temple.imageKey)}
                          alt={temple.name}
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>
                    </div>

                    {/* Minimal Cream Plaque: ONLY Temple Name + Arrow */}
                    <div className="-mt-3 relative z-10 w-[94%] rounded-xl border border-[#DEC07D] dark:border-[#E5B95E]/55 bg-[#FFF8EA] dark:bg-[#41316B] px-3 py-2.5 flex items-center justify-between gap-2 shadow-md">
                      <h3 className="text-[12px] sm:text-[13px] font-bold leading-tight text-[#5E1119] dark:text-[#FFF6E5] line-clamp-2">
                        {temple.name}
                      </h3>
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full crimson-cta-gradient text-white transition-transform group-hover:translate-x-0.5">
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* Sunset Temple Banner matching Image 7 */}
      <section className="py-10 parchment-bg">
        <Container>
          <div className="relative overflow-hidden rounded-2xl border-2 border-[#D4A246] shadow-lg">
            <img
              src={PILLAR_ASSETS.sunsetTempleBanner}
              alt="Golden South Indian temple at sunrise"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#5D241E]/88 via-[#7A2F23]/65 to-[#5D241E]/35"
              aria-hidden="true"
            />
            <div className="relative z-10 px-6 sm:px-10 py-10 sm:py-12 max-w-xl text-[#FFF8EA]">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#FBE09B] leading-tight">
                Sacred Temple Services for a Blessed Life
              </h2>
              <p className="mt-2.5 text-sm text-[#FFF0DC]">
                Select any temple above to explore authentic ritual packages and divine blessings.
              </p>
              <a
                href="#our-sacred-temples"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full gold-cta-gradient px-7 py-2.5 text-sm font-bold text-[#3B1E12] transition-transform hover:scale-[1.03]"
              >
                Explore Temples
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* 4-Item Trust Bar matching Image 7 */}
      <div className="pb-12 pt-2">
        <TrustBar />
      </div>
    </div>
  );
}
