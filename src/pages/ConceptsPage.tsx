import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { Container } from '../components/common/Container';
import { SacredImage } from '../components/common/SacredImage';
import { DESIGN_CONCEPTS } from '../config/conceptsConfig';

export function ConceptsPage() {
  return (
    <div className="pt-[68px]">
      <section className="py-14 parchment-bg border-b border-[#DEC07D] dark:border-[#E5B95E]/25">
        <Container>
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Design Concepts' },
            ]}
          />
          <p className="mt-5 text-xs font-medium tracking-[0.14em] uppercase text-[#7E0D1B] dark:text-[#F5D88A]">
            Creative Direction
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#5E1119] dark:text-[#FFF6E5] text-balance">
            Five Distinct Design Concepts
          </h1>
          <p className="mt-3 text-base text-[#5B3E2F] dark:text-[#E2D4F5] max-w-2xl leading-relaxed">
            Exploring five genuinely distinct visual systems for AstroVed Temple before selecting Concept 01 — Luxury Temple Marketplace (Modern Divine Luxury) — for the full live storefront implementation.
          </p>
        </Container>
      </section>

      <section className="py-16 parchment-bg">
        <Container className="space-y-10">
          {DESIGN_CONCEPTS.map((concept) => (
            <article
              key={concept.id}
              className={`grid grid-cols-1 lg:grid-cols-12 rounded-2xl border overflow-hidden ${
                concept.selected
                  ? 'border-[#D4A246] bg-[#FFF8EA] dark:bg-[#36285C]'
                  : 'border-[#DEC07D] dark:border-[#E5B95E]/30 bg-[#FFF8EA] dark:bg-[#36285C]'
              }`}
            >
              <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#463473]">
                <SacredImage
                  src={concept.image}
                  alt={concept.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs font-medium text-[#7E0D1B] dark:text-[#F5D88A] tabular-nums">
                      Concept {concept.number} · {concept.subtitle}
                    </p>
                    {concept.selected && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7E0D1B] dark:text-[#F5D88A]">
                        <Check className="h-3.5 w-3.5" />
                        Active Direction
                      </span>
                    )}
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#5E1119] dark:text-[#FFF6E5]">
                    {concept.title}
                  </h2>

                  <p className="text-sm sm:text-base leading-relaxed text-[#5B3E2F] dark:text-[#E2D4F5]">
                    {concept.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-[#E5C98E] dark:border-[#E5B95E]/20 text-xs">
                    <div>
                      <p className="font-semibold text-[#5E1119] dark:text-[#FFF6E5] mb-1">
                        Homepage Design
                      </p>
                      <p className="text-[#5B3E2F] dark:text-[#E2D4F5] leading-relaxed">
                        {concept.homepageTreatment}
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#5E1119] dark:text-[#FFF6E5] mb-1">
                        Temple Details Page
                      </p>
                      <p className="text-[#5B3E2F] dark:text-[#E2D4F5] leading-relaxed">
                        {concept.templePageTreatment}
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#5E1119] dark:text-[#FFF6E5] mb-1">
                        Product Grid
                      </p>
                      <p className="text-[#5B3E2F] dark:text-[#E2D4F5] leading-relaxed">
                        {concept.productGridTreatment}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#6B4A35] dark:text-[#E2D4F5]">
                      Palette
                    </span>
                    <div className="flex items-center gap-1.5">
                      {concept.palette.map((hex) => (
                        <span
                          key={hex}
                          title={hex}
                          style={{ backgroundColor: hex }}
                          className="h-5 w-5 rounded-full border border-[#7E0D1B]/20 dark:border-white/25"
                        />
                      ))}
                    </div>
                  </div>

                  {concept.selected && (
                    <Link
                      to="/"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7E0D1B] dark:text-[#F5D88A] hover:underline"
                    >
                      Explore Live Implementation
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </Container>
      </section>
    </div>
  );
}
