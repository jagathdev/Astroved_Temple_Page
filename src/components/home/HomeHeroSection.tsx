import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { TEMPLE_ART } from '../../config/assets';
import { Container } from '../common/Container';
import {
  GoldFlourish,
  OmEmblem,
  OrnamentalDivider,
  TempleCardCrest,
} from '../common/TempleOrnaments';

interface HomeHeroSectionProps {
  totalTemples: number;
  onExploreTemples: () => void;
}

export function HomeHeroSection({
  totalTemples,
  onExploreTemples,
}: HomeHeroSectionProps) {
  return (
    <section
      className="relative overflow-hidden bg-[#FFF9F0] border-b-2 border-[#E5BC64]/65"
      style={{
        paddingTop: 'max(0.5rem, env(safe-area-inset-top))',
      }}
    >
      <Container className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-7 w-full">
        {/* Mobile: Title -> Image -> Description -> CTA | Desktop: Balanced within 1 viewport */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-9 items-center">
          {/* Left: Badge, 2-Line Title, Tagline, Description & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5BC64]/80 bg-[#FFF3DB] px-3.5 py-1 mb-2.5">
              <OmEmblem className="h-5 w-5 shrink-0" />
              <span className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#8E1A26]">
                AstroVed Temple Services
              </span>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-2.5">
              <GoldFlourish className="hidden sm:block lg:hidden h-4 w-9" />
              <h1 className="font-display text-[clamp(2rem,3.6vw,3.4rem)] font-bold leading-[1.08] text-[#8E1A26]">
                Sacred Temples,
                <br />
                Eternal Blessings
              </h1>
              <GoldFlourish className="hidden sm:block lg:hidden h-4 w-9" flip />
            </div>

            <OrnamentalDivider className="my-2.5 w-full max-w-[240px]" />

            <p className="font-display italic text-base sm:text-lg lg:text-[1.35rem] font-semibold text-[#A46818]">
              Experience the Divine. Embrace the Sacred.
            </p>

            {/* Desktop Description & CTA */}
            <p className="hidden lg:block mt-3 max-w-lg text-[15px] leading-relaxed text-[#523A2D]">
              Connect with {totalTemples} ancient shrines across India. Participate in authentic Abhishekam, Homa, and Pooja performed by temple-trained Vedic priests in your name for peace, protection, and prosperity.
            </p>

            <p className="hidden lg:block mt-2 max-w-lg text-[14px] leading-relaxed text-[#6A4C3C]">
              Every ritual is performed with strict Agamic precision and heartfelt devotion, bringing timeless temple blessings directly to you and your family.
            </p>

            <div className="hidden lg:flex mt-3.5 items-center gap-2.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#8E1A26]">
              <span>Abhishekam</span>
              <span className="text-[#C89234]">•</span>
              <span>Homa</span>
              <span className="text-[#C89234]">•</span>
              <span>Pooja</span>
              <span className="text-[#C89234]">•</span>
              <span>Special Services</span>
            </div>

            <div className="hidden lg:flex mt-5 items-center">
              <button
                type="button"
                onClick={onExploreTemples}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full crimson-cta-gradient px-8 py-2.5 text-sm font-bold text-white whitespace-nowrap cursor-pointer transition-transform hover:scale-[1.03]"
              >
                <span>Explore Sacred Temples</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Right: Ornate Double-Framed Temple Shrine Arch with Gopuram Crest & Golden Halo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 lg:col-span-6 flex flex-col items-center lg:items-end"
          >
            <div className="relative w-full max-w-[440px] flex flex-col items-center">
              {/* Soft golden aura behind shrine arch */}
              <div
                className="pointer-events-none absolute inset-4 rounded-t-[220px] rounded-b-[28px] bg-[#FFE29A]/45 blur-2xl"
                aria-hidden="true"
              />

              {/* Golden Temple Gopuram Kalasam Crest */}
              <div className="w-[72%] -mb-1 relative z-10">
                <TempleCardCrest className="w-full h-7 sm:h-8 drop-shadow-md" />
              </div>

              {/* Carved Double-Bordered Temple Arch */}
              <div className="relative z-10 w-full rounded-t-[220px] sm:rounded-t-[250px] rounded-b-[24px] border-[3px] border-[#D69E3A] bg-gradient-to-b from-[#FFE8AA] via-[#D89F3C] to-[#9E6A1A] p-2 shadow-[0_24px_56px_-16px_rgba(168,112,20,0.48)] ring-2 ring-[#FFE9AD]/60">
                <div className="overflow-hidden rounded-t-[210px] sm:rounded-t-[240px] rounded-b-[16px] border-2 border-[#FFF6DE] bg-[#1B334D]">
                  <img
                    src={TEMPLE_ART.heroCholaTempleHd}
                    alt="Ancient Chola-style South Indian sandstone temple against a vibrant blue sky"
                    className="w-full h-auto aspect-[4/3.6] sm:aspect-[4/3.8] lg:max-h-[430px] object-cover object-center"
                  />
                </div>
                {/* Carved gold temple plinth base */}
                <div
                  className="mt-1.5 h-2 w-full rounded-full bg-gradient-to-r from-[#8C5B12] via-[#FFF1C6] to-[#8C5B12] opacity-90"
                  aria-hidden="true"
                />
              </div>

              {/* Decorative stepped sandstone shadow line below plinth */}
              <div
                className="relative z-10 mt-1 h-1.5 w-[92%] rounded-b-full bg-gradient-to-r from-transparent via-[#C89234]/55 to-transparent"
                aria-hidden="true"
              />
            </div>
          </motion.div>

          {/* Mobile Description & CTA (below Image) */}
          <div className="order-3 lg:hidden text-center flex flex-col items-center">
            <p className="max-w-md text-[13.5px] sm:text-sm leading-relaxed text-[#523A2D]">
              Connect with {totalTemples} ancient shrines across India. Participate in authentic Abhishekam, Homa, and Pooja performed by temple-trained Vedic priests in your name for peace, protection, and prosperity.
            </p>
            <button
              type="button"
              onClick={onExploreTemples}
              className="mt-4 inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-full crimson-cta-gradient px-8 py-2.5 text-sm font-bold text-white whitespace-nowrap cursor-pointer transition-transform hover:scale-[1.02]"
            >
              <span>Explore Sacred Temples</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
