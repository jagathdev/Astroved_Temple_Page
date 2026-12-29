import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Droplets,
  Flame,
  RefreshCw,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import {
  PILLAR_ASSETS,
  getAstroVedTempleImage,
  getTempleArtwork,
} from '../config/assets';
import {
  getAbhishekamMediums,
  getHomaDetails,
  getPoojaDetails,
} from '../config/ritualDetailsConfig';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { Container } from '../components/common/Container';
import { SacredImage } from '../components/common/SacredImage';
import {
  GoldFlourish,
  OmEmblem,
  OrnamentalDivider,
  TempleCardCrest,
  TrustBar,
} from '../components/common/TempleOrnaments';
import { ProductPrice } from '../components/products/ProductPrice';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { useTempleProducts } from '../hooks/useTempleProducts';
import { getTempleBySlug } from '../services/templeService';
import type { TempleProduct } from '../types/product';

type RitualChoice = 'pooja' | 'abhishekam' | 'homa';

export function TempleDetailPage() {
  const { slug = '' } = useParams();
  const { currency } = useCurrency();
  const { addItem } = useCart();

  const temple = getTempleBySlug(slug);

  const [activeRitual, setActiveRitual] = useState<RitualChoice>('pooja');
  const [selectedVarIdx, setSelectedVarIdx] = useState(0);
  const [selectedSubIdx, setSelectedSubIdx] = useState(0);
  const [showStickyNav, setShowStickyNav] = useState(false);

  useEffect(() => {
    setActiveRitual('pooja');
    setSelectedVarIdx(0);
    setSelectedSubIdx(0);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  useEffect(() => {
    setSelectedVarIdx(0);
    setSelectedSubIdx(0);
  }, [activeRitual]);

  // Show sticky section navbar ONLY after user scrolls past the hero
  useEffect(() => {
    const onScroll = () => {
      setShowStickyNav(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const {
    data: products = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useTempleProducts(temple, activeRitual, currency);

  const activeProduct: TempleProduct | undefined = products[0];
  const activeVariation = activeProduct?.variations[selectedVarIdx];
  const hasSubVariations = Boolean(
    activeVariation && activeVariation.subVariations.length > 0
  );
  const activeSubVariation = hasSubVariations
    ? activeVariation?.subVariations[selectedSubIdx] ??
    activeVariation?.subVariations[0]
    : undefined;

  const resolvedPrice = useMemo(() => {
    if (activeSubVariation) {
      return {
        sellingPrice: activeSubVariation.sellingPrice,
        listPrice: activeSubVariation.listPrice,
        currencyCode: activeSubVariation.currencyCode,
        currencySymbol: activeSubVariation.currencySymbol,
      };
    }
    return {
      sellingPrice: activeVariation?.sellingPrice ?? null,
      listPrice: activeVariation?.listPrice ?? null,
      currencyCode: activeVariation?.currencyCode ?? currency,
      currencySymbol:
        activeVariation?.currencySymbol ?? (currency === 'INR' ? '₹' : 'US $'),
    };
  }, [activeVariation, activeSubVariation, currency]);

  const jumpToPackage = (ritual: RitualChoice) => {
    setActiveRitual(ritual);
    document
      .getElementById('ritual-packages')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!temple) {
    return (
      <div className="pt-32 pb-24 min-h-[70vh] flex items-center justify-center parchment-bg">
        <Container className="text-center max-w-lg">
          <h1 className="font-display text-4xl font-bold text-[#8E1A26]">
            Temple Not Found
          </h1>
          <Link
            to="/"
            className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full crimson-cta-gradient px-7 py-2.5 text-sm font-semibold text-white"
          >
            Back to All 49 Temples
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Container>
      </div>
    );
  }

  const shortDeity = temple.deity
    .replace(/^Lord\s+|^Goddess\s+/i, '')
    .split('(')[0]
    .trim();
  const abhishekamMediums = getAbhishekamMediums(shortDeity);
  const homaInfo = getHomaDetails(temple);
  const poojaInfo = getPoojaDetails(temple);

  const handleAddToCart = () => {
    if (!activeProduct || !activeVariation || resolvedPrice.sellingPrice === null) {
      return;
    }
    addItem({
      productId: activeProduct.productId,
      productName: activeProduct.productName,
      templeSlug: temple.slug,
      templeName: temple.name,
      category: activeRitual,
      imageUrl:
        getAstroVedTempleImage(temple.slug) ||
        activeProduct.imageUrl ||
        getTempleArtwork(temple.slug, temple.imageKey),
      variationId: activeVariation.variationId,
      variationName: activeVariation.name,
      subVariationId: activeSubVariation?.subVariationId,
      subVariationName: activeSubVariation?.name,
      unitPrice: resolvedPrice.sellingPrice,
      listPrice: resolvedPrice.listPrice,
      currencyCode: resolvedPrice.currencyCode,
      currencySymbol: resolvedPrice.currencySymbol,
    });
  };

  const ritualTabs: Array<{
    key: RitualChoice;
    label: string;
    icon: typeof Sparkles;
  }> = [
      { key: 'pooja', label: 'POOJA', icon: Sparkles },
      { key: 'abhishekam', label: 'ABHISHEKAM', icon: Droplets },
      { key: 'homa', label: 'HOMA', icon: Flame },
    ];

  const sectionLinks = [
    { label: 'Packages', href: '#ritual-packages' },
    { label: 'Pooja', href: '#pooja-details' },
    { label: 'Abhishekam', href: '#abhishekam-details' },
    { label: 'Homa', href: '#homa-details' },
  ];

  return (
    <div className="parchment-bg">
      {/* Sticky Section Navbar — hidden at top, shown only on scroll */}
      <nav
        aria-label="Temple sections"
        className={`fixed top-3 inset-x-0 z-30 flex justify-center px-4 transition-all duration-300 pointer-events-none ${showStickyNav
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-4'
          }`}
      >
        <div className="pointer-events-auto inline-flex items-center gap-1 rounded-full border-2 border-[#E5BC64] bg-[#FFF9F0]/95 px-2 py-1 shadow-lg backdrop-blur-md">
          {sectionLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-xs font-bold text-[#7E1420] hover:bg-[#FFF0D1] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 1. HERO BANNER — Matched to Home Page Hero Style */}
      <section className="relative overflow-hidden bg-[#FFF9F0] border-b-2 border-[#E5BC64]/65">
        <Container className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-9 w-full">
          <div className="mb-4">
            <Breadcrumb
              items={[
                { label: 'Home', to: '/' },
                { label: 'Temples', to: '/#our-sacred-temples' },
                { label: temple.name },
              ]}
            />
          </div>

          {/* Mobile: Title -> Image -> Description -> CTA | Desktop: Text Left + Temple Arch Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="order-1 lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E5BC64]/80 bg-[#FFF3DB] px-3.5 py-1 mb-2.5">
                <OmEmblem className="h-5 w-5 shrink-0" />
                <span className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#8E1A26]">
                  AstroVed Temple Services
                </span>
              </div>

              <h1 className="font-display text-[clamp(2rem,3.8vw,3.35rem)] font-bold leading-[1.08] text-[#8E1A26] text-balance">
                {temple.name}
              </h1>

              <OrnamentalDivider className="my-2.5 w-full max-w-[240px]" />

              <p className="font-display italic text-lg sm:text-xl font-semibold text-[#A46818]">
                {temple.deity}
              </p>

              <p className="hidden lg:block mt-3 max-w-lg text-[15px] leading-relaxed text-[#523A2D]">
                {temple.aboutDescription}
              </p>

              <div className="hidden lg:flex mt-5 items-center">
                <a
                  href="#ritual-packages"
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full crimson-cta-gradient px-8 py-2.5 text-sm font-bold text-white whitespace-nowrap transition-transform hover:scale-[1.03]"
                >
                  <span>Book Your Divine Ritual</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            {/* Right: Ornate Double-Framed Temple Arch with Kalasam Crest */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="order-2 lg:col-span-6 flex flex-col items-center lg:items-end"
            >
              <div className="relative w-full max-w-[380px] flex flex-col items-center">
                <div
                  className="pointer-events-none absolute inset-4 rounded-t-[190px] rounded-b-[28px] bg-[#FFE29A]/45 blur-2xl"
                  aria-hidden="true"
                />
                <div className="w-[72%] -mb-1 relative z-10">
                  <TempleCardCrest className="w-full h-7 sm:h-8 drop-shadow-md" />
                </div>
                <div className="relative z-10 w-full rounded-t-[200px] rounded-b-[24px] border-[3px] border-[#D69E3A] bg-gradient-to-b from-[#FFE8AA] via-[#D89F3C] to-[#9E6A1A] p-2 shadow-[0_24px_56px_-16px_rgba(168,112,20,0.48)] ring-2 ring-[#FFE9AD]/60">
                  <div className="overflow-hidden rounded-t-[190px] rounded-b-[16px] border-2 border-[#FFF6DE] bg-[#4A2F1D]">
                    <SacredImage
                      src={getAstroVedTempleImage(temple.slug)}
                      fallbackSrc={getTempleArtwork(temple.slug, temple.imageKey)}
                      alt={`${temple.name} — ${temple.deity}`}
                      loading="eager"
                      className="w-full h-auto aspect-[1/1.05] lg:max-h-[390px] object-cover object-top"
                    />
                  </div>
                  <div
                    className="mt-1.5 h-1.5 w-full rounded-full bg-gradient-to-r from-[#8C5B12] via-[#FFF1C6] to-[#8C5B12] opacity-90"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </motion.div>

            {/* Mobile Description & CTA */}
            <div className="order-3 lg:hidden text-center flex flex-col items-center">
              <p className="max-w-md text-[13.5px] sm:text-sm leading-relaxed text-[#523A2D]">
                {temple.aboutDescription}
              </p>
              <a
                href="#ritual-packages"
                className="mt-4 inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-full crimson-cta-gradient px-8 py-2.5 text-sm font-bold text-white whitespace-nowrap transition-transform hover:scale-[1.02]"
              >
                <span>Book Your Divine Ritual</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. RITUAL PACKAGE SECTION */}
      <section id="ritual-packages" className="py-10 parchment-bg scroll-mt-16">
        <Container>
          <div className="rounded-[24px] border-2 border-[#D4A246] bg-[#FFF8EA] p-5 sm:p-8 shadow-lg">
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-3">
                <GoldFlourish className="hidden sm:block h-5 w-10" />
                <span className="inline-block rounded-full crimson-ribbon px-7 py-1.5 font-display text-xl sm:text-2xl font-bold text-[#FBE09B]">
                  Select Your Ritual Package
                </span>
                <GoldFlourish className="hidden sm:block h-5 w-10" flip />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pb-6 mb-6 border-b border-[#E5C98E]">
              <div
                role="tablist"
                aria-label="Select ritual type"
                className="flex flex-wrap items-center justify-center gap-2.5"
              >
                {ritualTabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeRitual === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveRitual(tab.key)}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-6 py-2 text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer ${active
                        ? 'crimson-cta-gradient text-white ring-2 ring-[#E5B95E]'
                        : 'bg-[#F3DFB5] text-[#5B2711] border border-[#D4A246]/70 hover:bg-[#EBD19B]'
                        }`}
                    >
                      <Icon className="h-4 w-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {isLoading ? (
              <div className="py-12 text-center animate-pulse space-y-4">
                <div className="h-6 w-56 mx-auto rounded bg-[#EEDAB0]" />
                <div className="flex flex-wrap justify-center gap-3">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="h-11 w-28 rounded-lg bg-[#F3E2BC]" />
                  ))}
                </div>
              </div>
            ) : isError ? (
              <div className="py-10 text-center space-y-3">
                <AlertCircle className="h-7 w-7 mx-auto text-[#7E0D1B]" />
                <p className="text-sm font-semibold text-[#5E1119]">
                  {error instanceof Error
                    ? error.message
                    : 'Unable to fetch live AstroVed pricing.'}
                </p>
                <button
                  type="button"
                  onClick={() => refetch()}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full crimson-cta-gradient px-5 text-xs font-semibold text-white cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Retry
                </button>
              </div>
            ) : activeProduct ? (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#7E0D1B]">
                      {activeProduct.productName}
                    </h3>
                    <p className="mt-1 text-xs text-[#6B4A35]">
                      {activeProduct.departmentName} · Product #{activeProduct.productId}
                    </p>
                  </div>
                  <ProductPrice
                    sellingPrice={resolvedPrice.sellingPrice}
                    listPrice={resolvedPrice.listPrice}
                    currencySymbol={resolvedPrice.currencySymbol}
                    currencyCode={resolvedPrice.currencyCode}
                    size="lg"
                  />
                </div>

                {activeVariation && (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#5B2711] mb-3">
                      {hasSubVariations
                        ? `1. Select ${activeVariation.typeName || 'Offering Medium'}`
                        : `Select ${activeVariation.typeName || 'Package Duration'}`}
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
                      {activeProduct.variations.map((v, idx) => {
                        const selected = idx === selectedVarIdx;
                        return (
                          <button
                            key={v.variationId}
                            type="button"
                            onClick={() => {
                              setSelectedVarIdx(idx);
                              setSelectedSubIdx(0);
                            }}
                            className={`flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer ${selected
                              ? 'border-[#7E0D1B] bg-[#7E0D1B] text-white'
                              : 'border-[#DFC07F] bg-white text-[#4B2314] hover:border-[#7E0D1B]'
                              }`}
                          >
                            <span
                              className={`h-3.5 w-3.5 shrink-0 rounded-full border-2 flex items-center justify-center ${selected ? 'border-white' : 'border-[#B8893A]'
                                }`}
                            >
                              {selected && (
                                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                              )}
                            </span>
                            <span className="truncate">{v.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {hasSubVariations && activeVariation && (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#5B2711] mb-3">
                      2. Select {activeVariation.subVariations[0]?.typeName || 'Days to Perform'}
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {activeVariation.subVariations.map((sv, idx) => {
                        const selected = idx === selectedSubIdx;
                        return (
                          <button
                            key={sv.subVariationId}
                            type="button"
                            onClick={() => setSelectedSubIdx(idx)}
                            className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold tabular-nums transition-all cursor-pointer ${selected
                              ? 'border-[#7E0D1B] bg-[#7E0D1B] text-white'
                              : 'border-[#DFC07F] bg-white text-[#4B2314] hover:border-[#7E0D1B]'
                              }`}
                          >
                            {sv.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="pt-5 border-t border-[#E5C98E] flex justify-end">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={resolvedPrice.sellingPrice === null}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full crimson-cta-gradient px-8 py-3 text-sm font-bold text-white whitespace-nowrap transition-transform hover:scale-[1.02] cursor-pointer disabled:opacity-50"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </Container>
      </section>

      {/* 3. POOJA EXPLANATION SECTION */}
      <section id="pooja-details" className="py-8 parchment-bg scroll-mt-16">
        <Container>
          <div className="rounded-[24px] border-2 border-[#DEC07D] bg-[#FFF8EA] p-6 sm:p-8 shadow-md space-y-6">
            <div className="text-center">
              <div className="inline-flex items-center gap-3">
                <GoldFlourish className="hidden sm:block h-5 w-10" />
                <span className="inline-block rounded-full crimson-ribbon px-7 py-1.5 font-display text-xl sm:text-2xl font-bold text-[#FBE09B]">
                  {shortDeity} Pooja Procedure
                </span>
                <GoldFlourish className="hidden sm:block h-5 w-10" flip />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="text-lg sm:text-xl font-bold text-[#7E0D1B]">
                  {poojaInfo.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#3D261A]">
                  {poojaInfo.intro}
                </p>
                <div className="space-y-3 pt-1">
                  {poojaInfo.steps.map((step, i) => (
                    <div key={step.title} className="flex gap-3">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full gold-cta-gradient text-xs font-bold text-[#3B1E12] tabular-nums">
                        {i + 1}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#2B1B14]">
                          {step.title}
                        </p>
                        <p className="text-xs leading-relaxed text-[#4B3224]">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border-2 border-[#D4A246] shadow-md">
                  <img
                    src={PILLAR_ASSETS.ritualProcedurePhoto}
                    alt={`${shortDeity} Pooja procedure`}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => jumpToPackage('pooja')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full crimson-cta-gradient px-8 py-2.5 text-sm font-bold text-white cursor-pointer transition-transform hover:scale-[1.03]"
              >
                Start Your Pooja Ritual
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. ABHISHEKAM EXPLANATION SECTION */}
      <section id="abhishekam-details" className="py-8 parchment-bg scroll-mt-16">
        <Container>
          <div className="rounded-[24px] border-2 border-[#DEC07D] bg-[#FFF8EA] p-6 sm:p-8 shadow-md space-y-6">
            <div className="text-center">
              <div className="inline-flex items-center gap-3">
                <GoldFlourish className="hidden sm:block h-5 w-10" />
                <span className="inline-block rounded-full crimson-ribbon px-7 py-1.5 font-display text-xl sm:text-2xl font-bold text-[#FBE09B]">
                  {shortDeity} Abhishekam Details
                </span>
                <GoldFlourish className="hidden sm:block h-5 w-10" flip />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {abhishekamMediums.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-[#E5C98E] bg-white p-4 shadow-xs"
                >
                  <h3 className="text-sm sm:text-base font-bold text-[#7E0D1B]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#3D261A]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => jumpToPackage('abhishekam')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full crimson-cta-gradient px-8 py-2.5 text-sm font-bold text-white cursor-pointer transition-transform hover:scale-[1.03]"
              >
                Start Your Abhishekam Ritual
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. HOMA EXPLANATION SECTION */}
      <section id="homa-details" className="py-8 parchment-bg scroll-mt-16">
        <Container>
          <div className="rounded-[24px] border-2 border-[#DEC07D] bg-[#FFF8EA] p-6 sm:p-8 shadow-md space-y-6">
            <div className="text-center">
              <div className="inline-flex items-center gap-3">
                <GoldFlourish className="hidden sm:block h-5 w-10" />
                <span className="inline-block rounded-full crimson-ribbon px-7 py-1.5 font-display text-xl sm:text-2xl font-bold text-[#FBE09B]">
                  {shortDeity} Homa Details
                </span>
                <GoldFlourish className="hidden sm:block h-5 w-10" flip />
              </div>
            </div>

            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#7E0D1B]">
                {homaInfo.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3D261A]">
                {homaInfo.intro}
              </p>
            </div>

            <div>
              <h3 className="text-base font-bold text-[#2B1B14] mb-3">
                Frequency of the Homa
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {homaInfo.frequencies.map((freq) => (
                  <div
                    key={freq.label}
                    className="rounded-xl border border-[#E5C98E] bg-white p-4"
                  >
                    <p className="text-sm font-bold text-[#7E0D1B]">
                      {freq.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4B3224]">
                      {freq.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-2">
                <h3 className="text-base font-bold text-[#2B1B14]">
                  Benefits of {shortDeity} Homa
                </h3>
                <ul className="space-y-1.5 text-sm text-[#3D261A] list-disc pl-5">
                  {homaInfo.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <p className="pt-3 text-sm font-bold text-[#7E0D1B]">
                  Mantra:{' '}
                  <span className="font-display italic text-lg text-[#A46818]">
                    {homaInfo.mantra}
                  </span>
                </p>
                <p className="pt-1 text-xs leading-relaxed text-[#4B3224]">
                  <strong>What you receive:</strong> {homaInfo.receiveNote}
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border-2 border-[#D4A246] shadow-md">
                  <img
                    src={PILLAR_ASSETS.ritualProcedurePhoto}
                    alt={`${shortDeity} Homa fire lab`}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => jumpToPackage('homa')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full crimson-cta-gradient px-8 py-2.5 text-sm font-bold text-white cursor-pointer transition-transform hover:scale-[1.03]"
              >
                Start Your Homa Ritual
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* Common Trust Bar */}
      <div className="py-10">
        <TrustBar />
      </div>
    </div>
  );
}
