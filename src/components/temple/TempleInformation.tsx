import { HelpCircle, Flame, Heart, ListChecks } from 'lucide-react';
import { TEMPLE_ART, getTempleArtwork } from '../../config/assets';
import type { Temple } from '../../types/temple';
import { Container } from '../common/Container';
import { HangingLamp } from '../common/TempleOrnaments';

export function TempleInformation({ temple }: { temple: Temple }) {
  const isKetu = temple.slug === 'ketu' || temple.slug.includes('kethu');
  const aboutImg = isKetu
    ? TEMPLE_ART.ketuMeditation
    : getTempleArtwork(temple.slug, temple.imageKey);

  const navItems = [
    { label: 'About', href: '#temple-about', icon: Flame, active: true },
    { label: 'Benefits', href: '#temple-benefits', icon: Heart, active: false },
    { label: 'Procedure', href: '#temple-procedure', icon: ListChecks, active: false },
    { label: 'FAQ', href: '#temple-faq', icon: HelpCircle, active: false },
  ];

  return (
    <section
      id="temple-about"
      className="relative py-10 lg:py-14 parchment-bg overflow-hidden"
    >
      {/* Hanging golden oil lamps flanking the About band matching Image 3 */}
      <HangingLamp className="pointer-events-none hidden xl:block absolute left-3 top-6 w-12 h-28 opacity-90" />
      <HangingLamp className="pointer-events-none hidden xl:block absolute right-3 top-6 w-12 h-28 opacity-90" />

      <Container>
        {/* Centered Pill Anchor Bar matching Image 3 */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex flex-wrap items-center justify-center rounded-full border border-[#DEC07D] dark:border-[#E5B95E]/30 bg-[#FFF8EA] dark:bg-[#1D1231] p-1 shadow-sm">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-5 py-1.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    item.active
                      ? 'crimson-cta-gradient text-white'
                      : 'text-[#5B1A1F] dark:text-[#E7DCF0] hover:text-[#7E0D1B] dark:hover:text-[#F0CB78]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>

        {/* Split About Section matching Image 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#7E0D1B] dark:text-[#F0CB78]">
              About {temple.name} Services
            </h2>
            <p className="text-[15px] leading-[1.75] text-[#2F1E16] dark:text-[#DFD3EC]">
              {temple.aboutDescription}
            </p>
            <div className="pt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-[#6E4926] dark:text-[#F0CB78]">
              <span>Deity: {temple.deity}</span>
              <span aria-hidden="true">·</span>
              <span>{temple.location}</span>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#DFC07F]/70 dark:border-[#E5B95E]/25 bg-[#FBF0D9] dark:bg-[#1D1231] shadow-[0_14px_34px_-16px_rgba(100,56,16,0.32)]">
              <img
                src={aboutImg}
                alt={`Spiritual meditation and grace of ${temple.deity}`}
                className="w-full h-auto aspect-[16/9] object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
