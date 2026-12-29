import { useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TEMPLE_ART } from '../../config/assets';
import { Container } from '../common/Container';
import { GoldFlourish } from '../common/TempleOrnaments';

const FEATURED_SHRINES = [
  {
    slug: 'ketu',
    title: 'Ketu',
    subtitle: 'Temple Services',
    image: TEMPLE_ART.ketuArchDeity,
  },
  {
    slug: 'lakshmi-narayan',
    title: 'Lakshmi Devi',
    subtitle: 'Pooja Services',
    image: TEMPLE_ART.archLakshmi,
  },
  {
    slug: 'ganesha-statue',
    title: 'Ganapathi',
    subtitle: 'Homa Services',
    image: TEMPLE_ART.archGanapathi,
  },
  {
    slug: 'shiva-lingam',
    title: 'Rudra Abhishekam',
    subtitle: 'Services',
    image: TEMPLE_ART.archShiva,
  },
  {
    slug: 'murugan',
    title: 'Subramanya',
    subtitle: 'Pooja Services',
    image: TEMPLE_ART.archMuruga,
  },
  {
    slug: 'maha-vishnu',
    title: 'Tirupati',
    subtitle: 'Temple Services',
    image: TEMPLE_ART.archTirupati,
  },
  {
    slug: 'shani-bhagavan-temple',
    title: 'Shani Homa',
    subtitle: 'Services',
    image: TEMPLE_ART.shani,
  },
  {
    slug: 'maa-durga',
    title: 'Durga Devi',
    subtitle: 'Pooja Services',
    image: TEMPLE_ART.durga,
  },
];

export function FeaturedTemplesBanner() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 280, behavior: 'smooth' });
  };

  return (
    <section className="py-10 lg:py-12 parchment-bg">
      <Container>
        <div className="relative rounded-[28px] border-2 border-[#D4A246] purple-banner-bg px-4 sm:px-8 pt-12 pb-10 shadow-[0_22px_50px_-20px_rgba(32,14,68,0.55)]">
          {/* Top centered ornate title plaque matching Image 2 */}
          <div className="absolute -top-6 inset-x-0 flex justify-center px-4">
            <div className="inline-flex items-center gap-3 rounded-full border-2 border-[#E0B45A] bg-gradient-to-b from-[#331B63] to-[#1D0E3D] px-6 sm:px-10 py-2 shadow-lg">
              <GoldFlourish className="hidden sm:block h-4 w-9" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5D88A] whitespace-nowrap">
                Explore 49 Temples
              </h2>
              <GoldFlourish className="hidden sm:block h-4 w-9" flip />
            </div>
          </div>

          {/* Left/Right Golden Carousel Buttons */}
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label="Scroll featured temples left"
            className="hidden md:inline-flex absolute left-3 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full gold-cta-gradient text-[#20123A] cursor-pointer transition-transform hover:scale-105"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={2.4} />
          </button>

          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label="Scroll featured temples right"
            className="hidden md:inline-flex absolute right-3 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full gold-cta-gradient text-[#20123A] cursor-pointer transition-transform hover:scale-105"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={2.4} />
          </button>

          {/* Horizontal arched shrine cards */}
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth md:px-6"
            style={{ scrollbarWidth: 'none' }}
          >
            {FEATURED_SHRINES.map((shrine) => (
              <Link
                key={shrine.slug}
                to={`/temple/${shrine.slug}`}
                className="group snap-start shrink-0 w-[200px] sm:w-[216px] lg:w-[224px] flex flex-col items-center"
              >
                {/* Golden arched doorway image */}
                <div className="w-full overflow-hidden rounded-t-[999px] border-2 border-[#E0B45A] bg-[#2D170E] shadow-lg">
                  <div className="aspect-[1/1.03] w-full overflow-hidden">
                    <img
                      src={shrine.image}
                      alt={shrine.title}
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Warm cream name plaque below arch */}
                <div className="-mt-3 relative z-10 w-full rounded-xl border border-[#DFB96E] bg-[#FFF6E3] px-3.5 py-2.5 flex items-center justify-between gap-2 shadow-md">
                  <div className="min-w-0 text-left">
                    <p className="text-[13px] font-bold text-[#1B1224] truncate">
                      {shrine.title}
                    </p>
                    <p className="text-[11px] font-medium text-[#6C5243] truncate">
                      {shrine.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#24164F] text-white transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href="#explore-temples"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full gold-cta-gradient px-8 py-2.5 text-sm font-bold text-[#20123A] transition-transform hover:scale-[1.03]"
            >
              View All 49 Temples
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
