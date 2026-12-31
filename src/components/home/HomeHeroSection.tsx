'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { TEMPLE_ART } from '../../config/assets';
import { Container } from '../common/Container';
import { OmEmblem, TempleCardCrest } from '../common/TempleOrnaments';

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
      className="relative overflow-hidden bg-[#FFF9F0] px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-4"
      style={{
        paddingTop: 'max(1rem, env(safe-area-inset-top))',
      }}
    >
      <Container className="max-w-6xl px-0">
        {/* Royal Crimson & Gold Hindu Temple Mandapam Banner */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[24px] sm:rounded-[30px] border-[3px] border-[#E5BC64] crimson-cta-gradient px-5 sm:px-8 lg:px-11 py-8 sm:py-10 lg:py-11 shadow-[0_26px_58px_-18px_rgba(126,13,27,0.52)]"
        >
          {/* Soft golden sanctum glow */}
          <div
            className="pointer-events-none absolute -top-20 left-1/3 h-72 w-[460px] rounded-full bg-[#FFE08A]/18 blur-3xl"
            aria-hidden="true"
          />
          {/* Subtle inner gold temple border frame */}
          <div
            className="pointer-events-none absolute inset-2.5 sm:inset-3 rounded-[18px] sm:rounded-[22px] border border-[#E5BC64]/45"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
            {/* Left: Compact 3-Tier Stepped Hindu Temple Photo Frame */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-[300px] sm:max-w-[330px] flex flex-col items-center">
                <div className="w-[70%] -mb-0.5 relative z-10">
                  <TempleCardCrest className="w-full h-6 drop-shadow-md" />
                </div>
                <div className="w-[52%] h-1.5 rounded-t-sm bg-gradient-to-r from-[#8E1A26] via-[#FFE08A] to-[#8E1A26] relative z-10" />
                <div className="w-[78%] h-2 rounded-t-sm bg-gradient-to-b from-[#FFE8AA] to-[#C89234] relative z-10 border-x border-t border-[#7E0D1B]/60" />

                <div className="relative z-10 w-full rounded-sm border-[2.5px] border-[#F5D88A] bg-gradient-to-b from-[#FFE8AA] via-[#D89F3C] to-[#9E6A1A] p-1.5 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.45)]">
                  <div className="flex items-stretch gap-1">
                    <div
                      className="w-2 shrink-0 rounded-sm bg-gradient-to-r from-[#8C5B12] via-[#FFF0C2] to-[#8C5B12]"
                      aria-hidden="true"
                    />
                    <div className="flex-1 min-w-0 overflow-hidden rounded-sm border border-[#FFF6DE] bg-[#1B334D]">
                      <img
                        src={TEMPLE_ART.heroCholaTempleHd}
                        alt="Ancient Chola-style South Indian sandstone temple against a vibrant blue sky"
                        className="w-full h-auto aspect-[4/3.6] object-cover object-center"
                      />
                    </div>
                    <div
                      className="w-2 shrink-0 rounded-sm bg-gradient-to-r from-[#8C5B12] via-[#FFF0C2] to-[#8C5B12]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="relative z-10 w-[104%] h-1.5 rounded-b-sm bg-gradient-to-r from-[#8E1A26] via-[#FFE08A] to-[#8E1A26]" />
                <div className="relative z-10 w-[108%] h-1.5 rounded-b-md bg-gradient-to-b from-[#D69E3A] to-[#8C5B12] shadow-md" />
              </div>
            </div>

            {/* Right: Royal Glowing Content */}
            <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#F5D88A]/65 bg-white/10 px-3.5 py-1 mb-3">
                <OmEmblem className="h-5 w-5 shrink-0" />
                <span className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFE08A]">
                  AstroVed Temple Services
                </span>
              </div>

              <h1 className="font-display text-[clamp(2rem,3.8vw,3.35rem)] font-bold leading-[1.08] text-[#FFF8EA] drop-shadow-[0_2px_10px_rgba(0,0,0,0.28)]">
                Sacred Temples,
                <br />
                Eternal Blessings
              </h1>

              <div
                className="my-3.5 h-[1.5px] w-36 bg-gradient-to-r from-[#FFE08A] via-[#F5D88A] to-transparent"
                aria-hidden="true"
              />

              <p className="font-display italic text-lg sm:text-xl font-semibold text-[#F8DA8D]">
                Experience the Divine. Embrace the Sacred.
              </p>

              <p className="mt-3 max-w-xl text-sm sm:text-[15px] leading-relaxed text-[#FFF3E0]/95">
                Connect with {totalTemples} ancient shrines across India. Participate in authentic Abhishekam, Homa, and Pooja performed by temple-trained Vedic priests in your name for peace, protection, and prosperity.
              </p>

              {/* Ritual Highlight Pills */}
              <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2">
                {['Abhishekam', 'Homa', 'Pooja', 'Special Services'].map((label) => (
                  <span
                    key={label}
                    className="rounded-full border border-[#F5D88A]/55 bg-white/10 px-3.5 py-1 text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#FFE8A8]"
                  >
                    {label}
                  </span>
                ))}
              </div>

              {/* Golden Primary CTA */}
              <button
                type="button"
                onClick={onExploreTemples}
                className="mt-6 inline-flex min-h-[48px] items-center gap-2.5 rounded-full gold-cta-gradient px-8 py-2.5 text-sm font-bold text-[#3B180E] whitespace-nowrap cursor-pointer transition-transform hover:scale-[1.03] shadow-lg"
              >
                <span>Explore Sacred Temples</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
