import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TEMPLE_ART } from '../../config/assets';
import { Container } from '../common/Container';
import { GoldFlourish } from '../common/TempleOrnaments';

const SERVICES = [
  {
    key: 'abhishekam',
    title: 'Abhishekam Services',
    subtitle: 'For Divine Blessings',
    image: TEMPLE_ART.svcAbhishekam,
  },
  {
    key: 'homa',
    title: 'Homa Services',
    subtitle: 'For Positive Energy',
    image: TEMPLE_ART.svcHoma,
  },
  {
    key: 'pooja',
    title: 'Pooja Services',
    subtitle: 'For Prosperity',
    image: TEMPLE_ART.svcPooja,
  },
  {
    key: 'special',
    title: 'Special Temples',
    subtitle: 'For Your Specific Needs',
    image: TEMPLE_ART.svcSpecial,
  },
];

export function RitualCategories() {
  return (
    <section
      id="ritual-categories"
      className="py-10 lg:py-14 parchment-bg"
    >
      <Container>
        {/* Centered Choose Your Service header with gold flourishes */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <GoldFlourish className="hidden sm:block h-5 w-12" />
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#7E0D1B] dark:text-[#F0CB78]">
              Choose Your Service
            </h2>
            <GoldFlourish className="hidden sm:block h-5 w-12" flip />
          </div>
          <p className="mt-1.5 text-sm font-medium text-[#3C281E] dark:text-[#D5C8E4]">
            Select a category to explore temple services
          </p>
        </div>

        {/* 4 cream cards matching Image 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.key}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to={`/rituals/${service.key}`}
                className="group block overflow-hidden rounded-2xl bg-[#FFF8EA] dark:bg-[#1D1231] border border-[#DEC07D] dark:border-[#E5B95E]/30 temple-card-shadow transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#F5E4C3]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-bold text-[#1E2040] dark:text-[#FAF2E1] leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#6A5243] dark:text-[#C5B7D6]">
                      {service.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#24164F] text-white dark:bg-[#C8943A] dark:text-[#170C2E] transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
