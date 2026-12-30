import { useEffect, useMemo, useState } from 'react';
import { getAstroVedTempleImage, getTempleArtwork } from '../config/assets';
import {
  HOME_TEMPLES,
  fetchHomeTemples,
  type HomeTempleItem,
} from '../config/homeTemples';
import { ALL_TEMPLES } from '../config/templeConfig';
import { HomeHeroSection } from '../components/home/HomeHeroSection';
import { SacredTemplesSection } from '../components/home/SacredTemplesSection';
import { WhyChooseSection } from '../components/home/WhyChooseSection';
import { FaqSection } from '../components/home/FaqSection';
import { SectionSplit } from '../components/home/SectionSplit';
import { TrustBar } from '../components/common/TempleOrnaments';

export function HomePage() {
  const [featuredTemples, setFeaturedTemples] =
    useState<HomeTempleItem[]>(HOME_TEMPLES);
  const [searchInput, setSearchInput] = useState('');
  const [showAll, setShowAll] = useState(false);

  // API-ready loader for initial 10 featured temples
  useEffect(() => {
    let active = true;
    fetchHomeTemples()
      .then((list) => {
        if (active && list.length > 0) setFeaturedTemples(list);
      })
      .catch(() => {
        // Keep bundled 10 featured temples on failure
      });
    return () => {
      active = false;
    };
  }, []);

  // Combined 49 temples preserving the curated 10 first with zero duplicates
  const allTemplesList = useMemo<HomeTempleItem[]>(() => {
    const seen = new Set(featuredTemples.map((t) => t.slug));
    const extras: HomeTempleItem[] = ALL_TEMPLES.filter(
      (t) => !seen.has(t.slug)
    ).map((t, idx) => ({
      id: 3000 + idx,
      slug: t.slug,
      name: t.name,
      deity: t.deity,
      imageUrl:
        getAstroVedTempleImage(t.slug) || getTempleArtwork(t.slug, t.imageKey),
      fallbackImage: getTempleArtwork(t.slug, t.imageKey),
      subtitle: 'AstroVed Temple Service',
    }));
    return [...featuredTemples, ...extras];
  }, [featuredTemples]);

  const query = searchInput.trim().toLowerCase();

  const displayedTemples = useMemo(() => {
    if (query) {
      return allTemplesList.filter(
        (t) =>
          t.name.toLowerCase().includes(query) ||
          t.deity.toLowerCase().includes(query)
      );
    }
    return showAll ? allTemplesList : featuredTemples;
  }, [allTemplesList, featuredTemples, query, showAll]);

  const scrollToTemples = () => {
    document
      .getElementById('our-sacred-temples')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleExploreTemples = () => {
    setShowAll(false);
    setSearchInput('');
    requestAnimationFrame(() => scrollToTemples());
  };

  const handleToggleShowAll = () => {
    const next = !showAll;
    setShowAll(next);
    if (!next) {
      requestAnimationFrame(() => scrollToTemples());
    }
  };

  return (
    <div className="parchment-bg min-h-screen overflow-x-clip">
      <HomeHeroSection
        totalTemples={allTemplesList.length}
        onExploreTemples={handleExploreTemples}
      />

      <SectionSplit />

      <SacredTemplesSection
        temples={displayedTemples}
        totalCount={allTemplesList.length}
        searchInput={searchInput}
        showAll={showAll}
        onSearchChange={setSearchInput}
        onToggleShowAll={handleToggleShowAll}
      />

      <SectionSplit />

      <WhyChooseSection />

      <SectionSplit />

      <FaqSection />

      <SectionSplit />

      <div className="pb-10 pt-4">
        <TrustBar />
      </div>
    </div>
  );
}
