import { Breadcrumb } from '../components/common/Breadcrumb';
import { Container } from '../components/common/Container';
import { TrustBar } from '../components/common/TempleOrnaments';
import { TempleGrid } from '../components/home/TempleGrid';

export function TemplesPage() {
  return (
    <div className="pt-[64px] parchment-bg">
      <section className="py-10 sky-hero-light border-b border-[#E0BE78]/60 dark:border-[#E5B95E]/20">
        <Container className="text-center flex flex-col items-center">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'All 49 Temples' },
            ]}
          />
          <h1 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-[#7E0D1B] dark:text-[#F0CB78]">
            All 49 Sacred Temples
          </h1>
          <p className="mt-2 text-base font-medium text-[#3C281E] dark:text-[#D5C8E4] max-w-2xl">
            Browse every consecrated shrine in the AstroVed Temple sanctuary by deity, tradition, or ritual category.
          </p>
        </Container>
      </section>

      <TempleGrid initialShowAll id="all-temples-directory" />

      <div className="pb-14">
        <TrustBar />
      </div>
    </div>
  );
}
