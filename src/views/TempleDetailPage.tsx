'use client';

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
import Link from 'next/link';
import { useParams } from 'next/navigation';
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
import { Container } from '../components/common/Container';
import { SacredImage } from '../components/common/SacredImage';
import {
  GoldFlourish,
  OmEmblem,
  OrnamentalDivider,
  TempleCardCrest,
  TrustBar,
} from '../components/common/TempleOrnaments';
import { SectionSplit } from '../components/home/SectionSplit';
import { ProductPrice } from '../components/products/ProductPrice';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { useTempleProducts } from '../hooks/useTempleProducts';
import { getTempleBySlug } from '../services/templeService';
import type { TempleProduct } from '../types/product';

type RitualChoice = 'pooja' | 'abhishekam' | 'homa';

export function TempleDetailPage() {
  const params = useParams<{ slug?: string }>();
  const slug = Array.isArray(params?.slug) ? params.slug[0] : (params?.slug ?? '');
  const { currency } = useCurrency();
  const { addItem } = useCart();

  const temple = getTempleBySlug(slug);

  const [activeRitual, setActiveRitual] = useState<RitualChoice>('pooja');
  const [selectedVarIdx, setSelectedVarIdx] = useState(0);
  const [selectedSubIdx, setSelectedSubIdx] = useState(0);
  const [showStickyNav, setShowStickyNav] = useState(false);
  const [activeSection, setActiveSection] = useState('ritual-packages');
  const [suppressNavUntilScroll, setSuppressNavUntilScroll] = useState(false);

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

  // Show floating top pill navbar when scrolling past hero, then auto-hide after 3 seconds of idle
  useEffect(() => {
    const sectionIds = [
      'ritual-packages',
      'pooja-details',
      'abhishekam-details',
      'homa-details',
    ];

    let hideTimer: ReturnType<typeof setTimeout> | null = null;

    const scheduleAutoHide = () => {
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        setShowStickyNav(false);
      }, 2000);
    };

    const onScroll = () => {
      const y = window.scrollY;
      if (y <= 360) {
        setShowStickyNav(false);
        if (hideTimer) clearTimeout(hideTimer);
        return;
      }

      if (!suppressNavUntilScroll) {
        setShowStickyNav(true);
        scheduleAutoHide();
      }

      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 180) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onWheelOrTouch = () => {
      if (suppressNavUntilScroll) {
        setSuppressNavUntilScroll(false);
      }
      if (window.scrollY > 360) {
        setShowStickyNav(true);
        scheduleAutoHide();
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onWheelOrTouch, { passive: true });
    window.addEventListener('touchmove', onWheelOrTouch, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheelOrTouch);
      window.removeEventListener('touchmove', onWheelOrTouch);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, [suppressNavUntilScroll]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setActiveSection(id);
    setSuppressNavUntilScroll(true);
    setShowStickyNav(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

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
            href="/"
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
    { id: 'ritual-packages', label: 'Packages', href: '#ritual-packages' },
    { id: 'pooja-details', label: 'Pooja', href: '#pooja-details' },
    { id: 'abhishekam-details', label: 'Abhishekam', href: '#abhishekam-details' },
    { id: 'homa-details', label: 'Homa', href: '#homa-details' },
  ];

  return (
    <div className="parchment-bg">
      {/* Floating Top Pill Navbar — appears on scroll, auto-hides after 3s of staying still */}
      <nav
        aria-label="Temple sections"
        className={`fixed top-3.5 inset-x-0 z-30 flex justify-center px-3 sm:px-4 transition-all duration-300 pointer-events-none ${showStickyNav
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-6'
          }`}
      >
        <div className="pointer-events-auto inline-flex items-center gap-1.5 sm:gap-2.5 rounded-full border-2 border-[#D69E3A] ring-2 ring-[#FFE8AA]/70 bg-gradient-to-b from-[#FFFDF8] via-[#FFF8E8] to-[#FFEFCA] p-2 sm:p-2.5 shadow-[0_18px_42px_-10px_rgba(92,50,12,0.46)] backdrop-blur-md">
          {sectionLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`rounded-full px-4 sm:px-7 py-2.5 sm:py-3 text-xs sm:text-[15px] font-bold tracking-wide transition-all duration-200 whitespace-nowrap ${isActive
                  ? 'crimson-cta-gradient text-white ring-1 ring-[#F6D37C] shadow-md scale-[1.03]'
                  : 'text-[#7E1420] hover:bg-[#F5DFB0]/80'
                  }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </nav>

      {/* 1. HERO BANNER — Matched to Home Page Hero Style */}
      <section className="relative overflow-hidden bg-[#FFF9F0] pt-10 lg:pt-8">
        <Container className="px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6 w-full">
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

      <SectionSplit />

      {/* 2. RITUAL PACKAGE SECTION */}
      <section id="ritual-packages" className="py-8 sm:py-10 parchment-bg scroll-mt-24">
        <Container>
          <div className="relative overflow-hidden rounded-[28px] border-2 border-[#D4A246] bg-gradient-to-b from-[#FFFDF7] via-[#FFF9EC] to-[#FFF2D6] p-5 sm:p-8 lg:p-9 shadow-[0_22px_54px_-22px_rgba(120,74,22,0.42)]">
            {/* Top vermilion-gold-vermilion royal bar */}
            <div
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#7E0D1B] via-[#F2C96B] to-[#7E0D1B]"
              aria-hidden="true"
            />
            {/* Subtle inner ornamental frame */}
            <div
              className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#E5BC64]/35"
              aria-hidden="true"
            />

            <div className="relative z-10 text-center mb-6">
              <div className="inline-flex items-center gap-3">
                <GoldFlourish className="hidden sm:block h-5 w-11" />
                <span className="inline-block rounded-full crimson-ribbon px-8 py-2 font-display text-xl sm:text-2xl font-bold text-[#FBE09B] shadow-md">
                  Select Your Ritual Package
                </span>
                <GoldFlourish className="hidden sm:block h-5 w-11" flip />
              </div>
            </div>

            {/* Segmented Golden Capsule Ritual Switcher */}
            <div className="relative z-10 flex justify-center pb-6 mb-6 border-b border-[#E5C98E]/80">
              <div
                role="tablist"
                aria-label="Select ritual type"
                className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border-2 border-[#DFB65F] bg-[#F8E9C8]/90 p-1.5 shadow-inner"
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
                      className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 sm:px-7 py-2 text-xs sm:text-sm font-bold tracking-wide transition-all duration-200 cursor-pointer ${active
                        ? 'crimson-cta-gradient text-white shadow-md scale-[1.02]'
                        : 'text-[#5B2711] hover:bg-[#FFF5DF]'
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
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#7E0D1B]">
                      {activeProduct.productName}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#6B4A35]">
                      {activeProduct.departmentName} · Product #{activeProduct.productId}
                    </p>
                  </div>
                  <div className="inline-flex items-center self-start md:self-auto rounded-2xl border-2 border-[#E5BC64] bg-white px-5 py-2.5 shadow-sm">
                    <ProductPrice
                      sellingPrice={resolvedPrice.sellingPrice}
                      listPrice={resolvedPrice.listPrice}
                      currencySymbol={resolvedPrice.currencySymbol}
                      currencyCode={resolvedPrice.currencyCode}
                      size="lg"
                    />
                  </div>
                </div>

                {activeVariation && (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#5B2711] mb-3">
                      {hasSubVariations
                        ? `1. Select ${activeVariation.typeName || 'Offering Medium'}`
                        : `Select ${activeVariation.typeName || 'Package Duration'}`}
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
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
                            className={`relative flex items-center justify-center rounded-xl border-2 px-3.5 py-3 text-center text-xs sm:text-[13px] font-bold transition-all duration-200 cursor-pointer ${selected
                              ? 'border-[#E5BC64] crimson-cta-gradient text-white shadow-[0_8px_20px_-6px_rgba(126,13,27,0.5)] -translate-y-0.5'
                              : 'border-[#E5C98E] bg-white text-[#4B2314] shadow-xs hover:border-[#C89234] hover:bg-[#FFF7E6] hover:-translate-y-0.5'
                              }`}
                          >
                            <span className="leading-snug">{v.name}</span>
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

                <div className="relative z-10 pt-5 mt-2 border-t border-[#E5C98E]/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-center sm:text-left">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8E1A26]">
                      Selected Package
                    </p>
                    <p className="text-sm font-semibold text-[#3B241A]">
                      {activeVariation?.name}
                      {activeSubVariation ? ` · ${activeSubVariation.name}` : ''}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={resolvedPrice.sellingPrice === null}
                    className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-full crimson-cta-gradient px-9 py-3 text-sm font-bold text-white whitespace-nowrap shadow-md transition-transform hover:scale-[1.03] cursor-pointer disabled:opacity-50"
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

      <SectionSplit />

      {/* 3. POOJA EXPLANATION SECTION */}
      <section id="pooja-details" className="py-8 sm:py-10 bg-[#FFF3DB]/45 scroll-mt-16">
        <Container>
          <div className="py-2 sm:py-4 space-y-6">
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

      <SectionSplit />

      {/* 4. ABHISHEKAM EXPLANATION SECTION */}
      <section id="abhishekam-details" className="py-8 sm:py-10 parchment-bg scroll-mt-16">
        <Container>
          <div className="py-2 sm:py-4 space-y-6">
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

      <SectionSplit />

      {/* 5. HOMA EXPLANATION SECTION */}
      <section id="homa-details" className="py-8 sm:py-10 bg-[#FFF3DB]/45 scroll-mt-16">
        <Container>
          <div className="py-2 sm:py-4 space-y-6">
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

      <SectionSplit />

      {/* Common Trust Bar */}
      <div className="pb-10 pt-4">
        <TrustBar />
      </div>
    </div>
  );
}
