import { motion } from 'framer-motion';
import {
  Award,
  Flame,
  Globe,
  HeartHandshake,
  Lock,
  Target,
} from 'lucide-react';
import { Container } from '../common/Container';
import { GoldFlourish } from '../common/TempleOrnaments';

interface PromiseItem {
  id: string;
  stat: string;
  title: string;
  description: string;
  icon: 'target' | 'flame' | 'heart' | 'award' | 'globe' | 'lock';
}

const PROMISE_ITEMS: PromiseItem[] = [
  {
    id: 'remedy',
    stat: 'Personalized',
    title: 'The Right Ritual for You',
    description:
      'Every Abhishekam, Homa, and Pooja is matched to your intention and birth star (Nakshatra) for authentic spiritual benefit.',
    icon: 'target',
  },
  {
    id: 'priests',
    stat: 'Agama Trained',
    title: 'Real Priests, Real Rituals',
    description:
      'Performed by temple-trained Agamic priests — with your name in the Sankalpam and done strictly as per Vedic texts.',
    icon: 'flame',
  },
  {
    id: 'guidance',
    stat: 'Authentic',
    title: 'Genuine Vedic Guidance',
    description:
      'Honest traditions passed down for generations. Pure devotion, complete transparency, and heartfelt spiritual care.',
    icon: 'heart',
  },
  {
    id: 'legacy',
    stat: '25+ Years',
    title: 'Serving Devotees Since 2000',
    description:
      'Trusted by millions of families and seekers across more than 120 countries with authentic temple rituals.',
    icon: 'award',
  },
  {
    id: 'global',
    stat: '120+ Countries',
    title: 'Join from Anywhere Worldwide',
    description:
      'We perform the sacred ritual at the temple shrine — you receive divine blessings, Prasad, and peace of mind at home.',
    icon: 'globe',
  },
  {
    id: 'privacy',
    stat: '100% Private',
    title: 'Your Details Stay Safe',
    description:
      'Never shared. Never sold. Your personal and Sankalpam details are used strictly for your sacred rituals.',
    icon: 'lock',
  },
];

function PromiseIcon({ type }: { type: PromiseItem['icon'] }) {
  const cls = 'h-6 w-6';
  switch (type) {
    case 'target':
      return <Target className={cls} strokeWidth={1.9} />;
    case 'flame':
      return <Flame className={cls} strokeWidth={1.9} />;
    case 'heart':
      return <HeartHandshake className={cls} strokeWidth={1.9} />;
    case 'award':
      return <Award className={cls} strokeWidth={1.9} />;
    case 'globe':
      return <Globe className={cls} strokeWidth={1.9} />;
    case 'lock':
      return <Lock className={cls} strokeWidth={1.9} />;
  }
}

export function WhyChooseSection() {
  return (
    <section className="py-16 lg:py-22 bg-[#FFF3DB]/75 dark:bg-[#135B6B]/85 border-y-2 border-[#E5BC64]/60 dark:border-[#F6CB6B]/35">
      <Container className="px-3 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-14">
          <div className="flex items-center justify-center gap-3">
            <GoldFlourish className="hidden sm:block h-5 w-12" />
            <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#8E1A26] dark:text-[#FFE08A] leading-tight text-balance">
              Why Choose AstroVed
            </h2>
            <GoldFlourish className="hidden sm:block h-5 w-12" flip />
          </div>
          <p className="mt-2 text-xs sm:text-sm font-medium text-[#5A3F31] dark:text-[#D8F2F7]">
            Trusted devotion paired with modern care for seekers worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-11 pt-2">
          {PROMISE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.28, delay: idx * 0.05 }}
              className="group relative flex flex-col items-center text-center rounded-[26px] border-2 border-[#DFB65F]/85 dark:border-[#F6CB6B]/50 bg-gradient-to-b from-[#FFFFFF] via-[#FFFDF7] to-[#FFF6E3] dark:from-[#1C7487] dark:to-[#135B6B] px-6 pt-11 pb-7 shadow-[0_16px_36px_-20px_rgba(120,74,22,0.4)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C89234] hover:shadow-[0_22px_42px_-18px_rgba(196,138,34,0.45)]"
            >
              {/* Floating Circular Gold & Vermilion Icon Medallion */}
              <div className="absolute -top-7 left-1/2 -translate-x-1/2 h-14 w-14 rounded-full border-[3px] border-[#FFF9F0] dark:border-[#135B6B] crimson-cta-gradient dark:bg-none dark:bg-[#F6CB6B] text-[#FFE08A] dark:text-[#0B3A46] shadow-[0_8px_20px_-6px_rgba(142,26,38,0.55)] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <PromiseIcon type={item.icon} />
              </div>

              {/* Inner subtle ornamental frame */}
              <div
                className="pointer-events-none absolute inset-2 rounded-[20px] border border-[#E5BC64]/35 dark:border-[#F6CB6B]/20"
                aria-hidden="true"
              />

              {/* Stat Pill Badge */}
              <span className="relative z-10 inline-flex items-center rounded-full border border-[#E5BC64]/80 dark:border-[#F6CB6B]/45 bg-[#FFF5DF] dark:bg-[#0D4A58]/75 px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8E1A26] dark:text-[#FFE08A]">
                {item.stat}
              </span>

              <h3 className="relative z-10 mt-3 font-display text-lg sm:text-[1.2rem] font-bold text-[#2B1B14] dark:text-[#FFF9EE] leading-snug">
                {item.title}
              </h3>

              {/* Tiny Gold Diamond Divider */}
              <div
                className="relative z-10 my-3 flex items-center gap-2 w-24"
                aria-hidden="true"
              >
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D69E3A]" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#C89234] dark:bg-[#F6CB6B]" />
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D69E3A]" />
              </div>

              <p className="relative z-10 text-xs sm:text-[13.5px] leading-relaxed text-[#5C4133] dark:text-[#DDF3F7]">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
