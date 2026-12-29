import { Compass, Flame, Heart, Shield, Sparkles, Star } from 'lucide-react';
import type { Temple } from '../../types/temple';
import { Container } from '../common/Container';
import { LotusEmblem } from '../common/TempleOrnaments';

const ICON_MAP = {
  shield: Shield,
  sun: Star,
  compass: Compass,
  heart: Heart,
  sparkles: Sparkles,
  flame: Flame,
};

export function TempleBenefits({ temple }: { temple: Temple }) {
  const shortName = temple.name.replace(/\s+(Bhagavan\s+)?Temple$/i, '').trim();

  return (
    <>
      {/* Benefits Arched Cream Panel matching Image 3 */}
      <section id="temple-benefits" className="py-12 parchment-bg">
        <Container>
          <div className="relative rounded-[28px] border-2 border-[#DEC07D] dark:border-[#E5B95E]/30 bg-[#FFF8EA] dark:bg-[#1D1231] px-6 sm:px-10 pt-12 pb-10 shadow-[0_16px_40px_-20px_rgba(110,64,18,0.28)]">
            <div className="absolute -top-6 inset-x-0 flex justify-center px-4">
              <div className="inline-flex items-center gap-3 rounded-full border-2 border-[#DFB96E] bg-[#FFF8EA] dark:bg-[#23143B] px-6 sm:px-9 py-2 shadow-md">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#7E0D1B] dark:text-[#F0CB78] whitespace-nowrap">
                  Benefits of {shortName} Worship
                </h2>
              </div>
            </div>

            <div className="flex justify-center mb-6">
              <LotusEmblem className="h-5 w-7" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E6CB90] dark:divide-[#E5B95E]/20">
              {temple.benefits.map((benefit) => {
                const Icon = ICON_MAP[benefit.icon] ?? Star;
                return (
                  <div
                    key={benefit.title}
                    className="flex flex-col items-center text-center px-5 py-5"
                  >
                    <div className="h-16 w-16 rounded-full bg-[#F5D692]/70 dark:bg-[#31204F] border border-[#D4A246] flex items-center justify-center text-[#7E0D1B] dark:text-[#F0CB78] mb-4 shadow-sm">
                      <Icon className="h-7 w-7" strokeWidth={1.8} />
                    </div>
                    <h3 className="text-[15px] font-bold text-[#7E0D1B] dark:text-[#F0CB78]">
                      {benefit.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4C3428] dark:text-[#CFC0DF]">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Ritual Procedure Timeline */}
      <section id="temple-procedure" className="py-12 parchment-bg">
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#7E0D1B] dark:text-[#F0CB78]">
              Ritual Procedure
            </h2>
            <p className="mt-1.5 text-sm text-[#4C3428] dark:text-[#CFC0DF]">
              Traditional Vedic workflow from booking to confirmation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {temple.procedure.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#DEC07D] dark:border-[#E5B95E]/25 bg-[#FFF8EA] dark:bg-[#1D1231] p-6 temple-card-shadow"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full crimson-cta-gradient text-sm font-bold text-white tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-4 text-[15px] font-bold text-[#162B5F] dark:text-[#FAF2E1]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4C3428] dark:text-[#CFC0DF]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
