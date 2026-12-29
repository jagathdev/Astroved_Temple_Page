import { motion } from 'framer-motion';
import { ArrowRight, Droplets, Flame, Sparkles, Star } from 'lucide-react';
import { getTempleArtwork } from '../../config/assets';
import type { TempleServiceTab } from '../../hooks/useTempleProducts';
import type { Temple } from '../../types/temple';
import { Breadcrumb } from '../common/Breadcrumb';
import { Container } from '../common/Container';
import { HangingBell, OrnamentalDivider } from '../common/TempleOrnaments';

interface TempleDetailHeroProps {
  temple: Temple;
  activeTab: TempleServiceTab;
  onSelectTab: (tab: TempleServiceTab) => void;
}

export function TempleDetailHero({
  temple,
  activeTab,
  onSelectTab,
}: TempleDetailHeroProps) {
  const shortName = temple.name.replace(/\s+(Bhagavan\s+)?Temple$/i, '').trim();

  const pills: Array<{ key: TempleServiceTab; label: string; icon: typeof Flame }> = [
    { key: 'pooja', label: 'Pooja', icon: Sparkles },
    { key: 'abhishekam', label: 'Abhishekam', icon: Droplets },
    { key: 'homa', label: 'Homa', icon: Flame },
    { key: 'all', label: 'All Services', icon: Star },
  ];

  const handleJump = (tab: TempleServiceTab) => {
    onSelectTab(tab);
    document.getElementById('temple-services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-[64px] sky-hero-light overflow-hidden border-b border-[#E0BE78]/60 dark:border-[#E5B95E]/20">
      <HangingBell className="pointer-events-none hidden lg:block absolute right-6 top-[60px] w-12 h-24 drop-shadow-md z-10" />

      <Container className="relative z-10 py-10 lg:py-14">
        <div className="mb-5">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Temples', to: '/temples' },
              { label: temple.name },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Ornate Carved Golden Arch Deity Frame matching Image 3 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-[360px] rounded-t-[180px] rounded-b-2xl border-[3px] border-[#C8943A] bg-gradient-to-b from-[#F5D88A] via-[#C8943A] to-[#8C5B14] p-2.5 shadow-[0_22px_50px_-18px_rgba(95,52,14,0.45)]">
              <div className="overflow-hidden rounded-t-[168px] rounded-b-xl border border-[#FFF2CF]/70 bg-[#2A140B] aspect-[3/3.45]">
                <img
                  src={getTempleArtwork(temple.slug, temple.imageKey)}
                  alt={`${temple.name} — ${temple.deity}`}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Stacked Crimson + Navy Hero Lockup matching Image 3 */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-center text-center"
          >
            <h1 className="font-display font-bold leading-[0.98] tracking-tight">
              <span className="block text-[clamp(3rem,6vw,5rem)] text-[#7E0D1B] dark:text-[#F0CB78]">
                {shortName}
              </span>
              <span className="block text-[clamp(2.2rem,4.4vw,3.5rem)] text-[#162B5F] dark:text-[#FAF2E1]">
                Temple Services
              </span>
            </h1>

            <OrnamentalDivider className="my-4 w-full max-w-[260px]" />

            <p className="text-base sm:text-lg font-semibold text-[#2A1710] dark:text-[#E8DCF5] max-w-md leading-snug text-balance">
              {temple.shortDescription}
            </p>

            {/* Quick Pill Service Selectors matching Image 3 */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              {pills.map((pill) => {
                const Icon = pill.icon;
                const active = activeTab === pill.key;
                return (
                  <button
                    key={pill.key}
                    type="button"
                    onClick={() => handleJump(pill.key)}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs sm:text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap shadow-xs ${
                      active
                        ? 'crimson-cta-gradient text-white'
                        : 'bg-[#FFF9EC] dark:bg-[#23143B] text-[#4E161C] dark:text-[#FAF2E1] border border-[#E0BE78] dark:border-[#E5B95E]/30 hover:border-[#7E0D1B] dark:hover:border-[#F0CB78]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {pill.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-7">
              <a
                href="#temple-services"
                className="inline-flex min-h-[50px] items-center gap-2 rounded-full crimson-cta-gradient px-9 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03] whitespace-nowrap"
              >
                Book Now
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Curved parchment transition into About section */}
      <div className="relative h-8 w-full overflow-hidden" aria-hidden="true">
        <div className="absolute inset-x-[-6%] top-2 h-16 rounded-t-[100%] bg-[#FCF3E0] dark:bg-[#110A1E] border-t-2 border-[#E2BE78]/70 dark:border-[#E5B95E]/25" />
      </div>
    </section>
  );
}
