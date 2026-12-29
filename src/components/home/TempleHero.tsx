import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { TEMPLE_ART } from '../../config/assets';
import { Container } from '../common/Container';
import {
  HangingBell,
  OmEmblem,
  OrnamentalDivider,
} from '../common/TempleOrnaments';

export function TempleHero() {
  return (
    <section className="relative pt-[64px] sky-hero-light overflow-hidden border-b border-[#E0BE78]/60 dark:border-[#E5B95E]/20">
      {/* Hanging golden temple bells matching reference mockups */}
      <HangingBell className="pointer-events-none hidden sm:block absolute left-3 md:left-7 top-[60px] w-11 md:w-14 h-24 md:h-28 drop-shadow-md z-20" />
      <HangingBell className="pointer-events-none hidden xl:block absolute right-5 top-[60px] w-12 h-24 drop-shadow-md z-20" />

      <Container className="relative z-10 py-10 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Typographic Lockup matching Image 1 & 2 */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 text-center lg:text-center flex flex-col items-center"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="h-px w-10 bg-[#C8943A]" aria-hidden="true" />
              <OmEmblem className="h-10 w-10" />
              <span className="h-px w-10 bg-[#C8943A]" aria-hidden="true" />
            </div>

            <h1 className="font-display font-bold leading-[0.95] tracking-tight">
              <span className="block text-[clamp(2.5rem,5vw,3.9rem)] text-[#162B5F] dark:text-[#FAF2E1]">
                AstroVed
              </span>
              <span className="block text-[clamp(3.3rem,6.4vw,5.4rem)] text-[#7E0D1B] dark:text-[#F0CB78]">
                Temple
              </span>
            </h1>

            <p className="mt-3 font-display text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-[#162B5F] dark:text-[#E8DCF5] leading-snug text-balance">
              Connect with Divine Energy
            </p>

            <p className="mt-2 text-sm sm:text-[15px] font-medium text-[#3B261C] dark:text-[#D9CCE6] max-w-sm leading-relaxed">
              Perform Abhishekam, Homa and Pooja at sacred temples across India
            </p>

            <OrnamentalDivider className="my-4 w-full max-w-[260px]" />

            <div className="mb-5 rounded-full border border-[#C8943A]/85 bg-[#FFF7E6]/85 dark:bg-[#23133D]/80 px-5 py-1.5 text-xs font-semibold text-[#2A1710] dark:text-[#F0CB78] shadow-xs">
              Abhishekam · Homa · Pooja
            </div>

            <a
              href="#explore-temples"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full crimson-cta-gradient px-8 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.03] whitespace-nowrap"
            >
              Explore 49 Temples
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>

          {/* Right luminous gopuram + ornate arched deity artwork */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative flex justify-center"
          >
            <div className="relative w-full overflow-hidden rounded-2xl border-2 border-[#DFB96E]/80 dark:border-[#E5B95E]/40 shadow-[0_18px_45px_-16px_rgba(110,64,18,0.35)] bg-[#F9E8C8]">
              <img
                src={TEMPLE_ART.heroGopuramDeity}
                alt="Golden South Indian temple gopuram with ornate Vishnu and Lakshmi sanctum arch"
                className="w-full h-auto aspect-[16/9] sm:aspect-[1.82/1] object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Soft curved cream transition arch into sanctuary below */}
      <div className="relative h-8 w-full overflow-hidden" aria-hidden="true">
        <div className="absolute inset-x-[-6%] top-2 h-16 rounded-t-[100%] bg-[#FCF3E0] dark:bg-[#110A1E] border-t-2 border-[#E2BE78]/70 dark:border-[#E5B95E]/25" />
      </div>
    </section>
  );
}
