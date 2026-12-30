'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Droplets,
  Flame,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  X,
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
  const [activePoojaStep, setActivePoojaStep] = useState(0);
  const [activeAbhishekamIdx, setActiveAbhishekamIdx] = useState(0);
  const [cartConfirmOpen, setCartConfirmOpen] = useState(false);
  const [cartFetchHtml, setCartFetchHtml] = useState('');
  const [isCartLoading, setIsCartLoading] = useState(false);

  // Auto-advance the Pooja Procedure timeline animation (1 -> 2 -> 3 -> 4 -> loop)
  useEffect(() => {
    const timer = setInterval(() => {
      setActivePoojaStep((prev) => (prev + 1) % 4);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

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
            Back to All Temples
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

  const handleAddToCart = async () => {
    if (!activeProduct || !activeVariation || resolvedPrice.sellingPrice === null) {
      return;
    }

    const cartAddUrl =
      process.env.NEXT_PUBLIC_ASTROVED_CART_URL?.trim() ||
      'https://www.astroved.com/Cart.aspx';
    const cartFetchUrl =
      process.env.NEXT_PUBLIC_ASTROVED_CART_FETCH_URL?.trim() ||
      'https://www.astroved.com/mycartphp.aspx';

    const params = new URLSearchParams({
      id: String(activeProduct.productId),
    });

    setCartConfirmOpen(true);
    setIsCartLoading(true);
    setCartFetchHtml('');

    // 1. Send only product id to add to AstroVed cart (no new tab)
    try {
      await fetch(`${cartAddUrl}?${params.toString()}`, {
        method: 'GET',
        credentials: 'include',
        mode: 'no-cors',
      });
    } catch {
      // Ignore network/CORS errors on no-cors request
    }

    // 2. Fetch cart details from NEXT_PUBLIC_ASTROVED_CART_FETCH_URL
    try {
      const res = await fetch(cartFetchUrl, {
        method: 'GET',
        credentials: 'include',
      });
      if (res.ok) {
        const html = await res.text();
        setCartFetchHtml(html);
      }
    } catch {
      // CORS may block reading cross-origin HTML directly in the browser
    } finally {
      setIsCartLoading(false);
    }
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
    <div className="parchment-bg pb-20 lg:pb-0">
      {/* Floating Top Pill Navbar — appears on scroll, auto-hides after 3s of staying still */}
      <nav
        aria-label="Temple sections"
        className={`fixed top-3 inset-x-0 z-30 flex justify-center px-3 sm:px-4 transition-all duration-300 pointer-events-none ${showStickyNav
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-6'
          }`}
      >
        <div className="pointer-events-auto max-w-full overflow-x-auto inline-flex items-center gap-0.5 sm:gap-2.5 rounded-full border-2 border-[#D69E3A] ring-2 ring-[#FFE8AA]/70 bg-gradient-to-b from-[#FFFDF8] via-[#FFF8E8] to-[#FFEFCA] p-1 sm:p-2 shadow-[0_18px_42px_-10px_rgba(92,50,12,0.46)] backdrop-blur-md">
          {sectionLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`rounded-full px-2 sm:px-7 py-1.5 sm:py-2.5 text-[9.5px] sm:text-[15px] font-bold tracking-wide transition-all duration-200 whitespace-nowrap shrink-0 ${isActive
                  ? 'crimson-cta-gradient text-white ring-1 ring-[#F6D37C] shadow-md'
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
                {/* 3-Tier Stepped Dravidian Gopuram Roof */}
                <div className="w-[46%] h-2 rounded-t-sm bg-gradient-to-r from-[#7E0D1B] via-[#FFE08A] to-[#7E0D1B] relative z-10 border-x border-t border-[#9E6A1A]/70" />
                <div className="w-[66%] h-2.5 rounded-t-sm bg-gradient-to-b from-[#FFE8AA] via-[#D89F3C] to-[#9E6A1A] relative z-10 border-x-2 border-t border-[#7E0D1B]/60 shadow-sm" />
                <div className="w-[88%] h-3 rounded-t-sm bg-gradient-to-r from-[#8E1A26] via-[#D69E3A] to-[#8E1A26] relative z-10 border-x-2 border-t border-[#FFE8AA]/70 shadow-sm" />

                {/* Carved Double-Bordered Hindu Sanctum Frame with Fluted Pillars */}
                <div className="relative z-10 w-full rounded-sm border-[3px] border-[#8E1A26] bg-gradient-to-b from-[#FFE8AA] via-[#D89F3C] to-[#9E6A1A] p-2.5 shadow-[0_26px_58px_-16px_rgba(142,26,38,0.42)] ring-2 ring-[#E5BC64]">
                  <div className="flex items-stretch gap-1.5">
                    <div
                      className="w-2.5 shrink-0 rounded-sm bg-gradient-to-r from-[#8C5B12] via-[#FFF0C2] to-[#8C5B12] border-y-2 border-[#7E0D1B]"
                      aria-hidden="true"
                    />
                    <div className="flex-1 min-w-0 overflow-hidden rounded-sm border-2 border-[#FFF6DE] bg-[#4A2F1D] shadow-inner">
                      <SacredImage
                        src={getAstroVedTempleImage(temple.slug)}
                        fallbackSrc={getTempleArtwork(temple.slug, temple.imageKey)}
                        alt={`${temple.name} — ${temple.deity}`}
                        loading="eager"
                        className="w-full h-auto aspect-[1/1.05] lg:max-h-[370px] object-cover object-top"
                      />
                    </div>
                    <div
                      className="w-2.5 shrink-0 rounded-sm bg-gradient-to-r from-[#8C5B12] via-[#FFF0C2] to-[#8C5B12] border-y-2 border-[#7E0D1B]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* 2-Step Carved Temple Plinth Base */}
                <div className="relative z-10 w-[103%] h-2 rounded-b-sm bg-gradient-to-r from-[#7E0D1B] via-[#FFE08A] to-[#7E0D1B] shadow-md" />
                <div className="relative z-10 w-[106%] h-2 rounded-b-md bg-gradient-to-b from-[#D69E3A] to-[#8C5B12] shadow-lg" />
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

            {/* Segmented Golden Capsule Ritual Switcher — strictly contained inside on all mobile screens */}
            <div className="relative z-10 flex justify-center pb-6 mb-6 border-b border-[#E5C98E]/80">
              <div
                role="tablist"
                aria-label="Select ritual type"
                className="flex sm:inline-flex items-center gap-1 sm:gap-1.5 w-full sm:w-auto max-w-full overflow-hidden rounded-full border-2 border-[#DFB65F] bg-[#F8E9C8]/90 p-1 sm:p-1.5 shadow-inner"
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
                      className={`inline-flex flex-auto sm:flex-none min-w-0 min-h-[36px] sm:min-h-[42px] items-center justify-center gap-1 sm:gap-2 rounded-full px-1.5 sm:px-7 py-1.5 sm:py-2 text-[9px] sm:text-sm font-bold tracking-tight sm:tracking-wide transition-all duration-200 whitespace-nowrap cursor-pointer ${active
                        ? 'crimson-cta-gradient text-white shadow-md'
                        : 'text-[#5B2711] hover:bg-[#FFF5DF]'
                        }`}
                    >
                      <Icon className="h-3 w-3 sm:h-4 sm:w-4 shrink-0" />
                      <span>{tab.label}</span>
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

                <div className="relative z-10 mt-4 rounded-2xl border-2 border-[#E5BC64] bg-white/95 p-4 sm:p-5 shadow-[0_12px_28px_-16px_rgba(120,74,22,0.34)] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-center sm:text-left min-w-0">
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#8E1A26]">
                      Selected Package
                    </p>
                    <p className="mt-0.5 font-display text-base sm:text-lg font-bold text-[#2B1B14] leading-snug">
                      {activeProduct.productName}
                    </p>
                    <p className="text-xs sm:text-[13px] font-medium text-[#6A4C3C]">
                      {activeVariation?.name}
                      {activeSubVariation ? ` · ${activeSubVariation.name}` : ''}
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 shrink-0 w-full sm:w-auto">
                    <ProductPrice
                      sellingPrice={resolvedPrice.sellingPrice}
                      listPrice={resolvedPrice.listPrice}
                      currencySymbol={resolvedPrice.currencySymbol}
                      currencyCode={resolvedPrice.currencyCode}
                      size="lg"
                    />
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

            <div className="max-w-3xl mx-auto text-center space-y-2">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#7E0D1B]">
                {poojaInfo.title}
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#3D261A]">
                {poojaInfo.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="relative pl-2">
                  {/* Base vertical timeline track */}
                  <div
                    className="absolute left-[23px] top-6 bottom-6 w-[2.5px] rounded-full bg-[#E6CFA0]/60"
                    aria-hidden="true"
                  />
                  {/* Live animated progress line drawing down to activePoojaStep */}
                  <motion.div
                    className="absolute left-[23px] top-6 w-[2.5px] origin-top rounded-full bg-gradient-to-b from-[#8E1A26] via-[#C89234] to-[#E5BC64]"
                    animate={{
                      height: `${(activePoojaStep / Math.max(poojaInfo.steps.length - 1, 1)) * 84}%`,
                    }}
                    transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden="true"
                  />

                  <div className="space-y-4">
                    {poojaInfo.steps.map((step, i) => {
                      const isActive = i === activePoojaStep;
                      const isCompleted = i < activePoojaStep;
                      return (
                        <motion.button
                          key={step.title}
                          type="button"
                          onClick={() => setActivePoojaStep(i)}
                          initial={{ opacity: 0, x: -16 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.25 }}
                          transition={{
                            duration: 0.35,
                            delay: i * 0.08,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="relative flex w-full items-start gap-4 text-left cursor-pointer"
                        >
                          {/* Numbered Node: Completed (Gold) / Active (Glowing Vermilion) / Upcoming (Soft Cream) */}
                          <motion.span
                            animate={{
                              scale: isActive ? 1.06 : 1,
                            }}
                            transition={{
                              duration: 0.65,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className={`relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums transition-all duration-700 ease-out ${isActive
                              ? 'crimson-cta-gradient text-[#FFE08A] ring-4 ring-[#E5BC64]/50 shadow-[0_6px_20px_-4px_rgba(142,26,38,0.5)]'
                              : isCompleted
                                ? 'gold-cta-gradient text-[#3B180E] border-2 border-[#FFF9F0] shadow-sm'
                                : 'bg-[#FFF3DB] text-[#8E5B32] border border-[#E5C98E]'
                              }`}
                          >
                            {String(i + 1).padStart(2, '0')}
                          </motion.span>

                          {/* Step Card: Active / Completed / Upcoming */}
                          <div
                            className={`flex-1 rounded-2xl px-4 sm:px-5 py-3.5 transition-all duration-700 ease-out ${isActive
                              ? 'border-2 border-[#C89234] bg-gradient-to-r from-[#FFF7E2] to-[#FFFDF8] shadow-[0_14px_30px_-14px_rgba(168,112,20,0.42)] -translate-y-0.5'
                              : isCompleted
                                ? 'border border-[#D69E3A]/80 bg-[#FFFBF2]'
                                : 'border border-[#EAD8B5] bg-[#FFFDF9]/80 opacity-85 hover:opacity-100'
                              }`}
                          >
                            <p
                              className={`font-display text-sm sm:text-[15.5px] font-bold transition-colors duration-700 ease-out ${isActive
                                ? 'text-[#7E0D1B]'
                                : isCompleted
                                  ? 'text-[#5E2A14]'
                                  : 'text-[#4B3224]'
                                }`}
                            >
                              {step.title}
                            </p>
                            <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#4B3224]">
                              {step.detail}
                            </p>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <div className="relative flex items-center justify-center w-full max-w-[340px]">
                  {/* Soft glowing golden aura */}
                  <div
                    className="pointer-events-none absolute inset-2 rounded-full bg-[#FFE29A]/50 blur-2xl"
                    aria-hidden="true"
                  />
                  {/* Outer dashed ornamental gold ring */}
                  <div
                    className="pointer-events-none absolute inset-0 rounded-full border-2 border-dashed border-[#D69E3A]/60"
                    aria-hidden="true"
                  />
                  {/* Inner circular deity medallion */}
                  <div className="relative z-10 m-3 w-full aspect-square overflow-hidden rounded-full border-[4px] border-[#D69E3A] ring-4 ring-[#8E1A26]/15 p-1.5 bg-gradient-to-b from-[#FFE8AA] to-[#C89234] shadow-[0_22px_50px_-14px_rgba(120,74,22,0.48)]">
                    <div className="h-full w-full overflow-hidden rounded-full border-2 border-[#FFF6DE] bg-[#4A2F1D]">
                      <SacredImage
                        src={getAstroVedTempleImage(temple.slug)}
                        fallbackSrc={getTempleArtwork(temple.slug, temple.imageKey)}
                        alt={`${shortDeity} Pooja procedure`}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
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

            {/* 2-Column Devotional Offering Cards with Droplets Icon */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {abhishekamMediums.map((item) => (
                <div
                  key={item.name}
                  className="group flex items-start gap-4 rounded-2xl border border-[#E5C98E]/80 border-l-4 border-l-[#C89234] bg-gradient-to-br from-[#FFFDF9] to-[#FFF6E3] p-5 shadow-[0_10px_26px_-16px_rgba(120,74,22,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:border-l-[#8E1A26] hover:shadow-[0_14px_30px_-14px_rgba(120,74,22,0.4)]"
                >
                  <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl crimson-cta-gradient text-[#FFE08A] shadow-sm transition-transform duration-200 group-hover:scale-105">
                    <Droplets className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm sm:text-[16px] font-bold text-[#7E0D1B] leading-snug">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-[13.5px] leading-relaxed text-[#4B3224]">
                      {item.description}
                    </p>
                  </div>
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

            <div className="max-w-3xl mx-auto text-center space-y-2">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#7E0D1B]">
                {homaInfo.title}
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#3D261A]">
                {homaInfo.intro}
              </p>
            </div>

            <div>
              <h3 className="text-center font-display text-lg font-bold text-[#2B1B14] mb-5">
                Frequency of the Homa
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {homaInfo.frequencies.map((freq, idx) => (
                  <div
                    key={`${freq.label}-${idx}`}
                    className="group relative overflow-hidden rounded-2xl border-2 border-[#E5C98E] bg-gradient-to-b from-[#FFFDF8] to-[#FFF4DD] p-5 text-center shadow-[0_12px_28px_-16px_rgba(120,74,22,0.36)] transition-all duration-200 hover:-translate-y-1 hover:border-[#C89234]"
                  >
                    <div
                      className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#8E1A26] via-[#F2C96B] to-[#8E1A26]"
                      aria-hidden="true"
                    />
                    <span className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full crimson-cta-gradient text-[#FFE08A] shadow-sm transition-transform duration-200 group-hover:scale-110">
                      <Flame className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <p className="font-display text-base font-bold text-[#7E0D1B]">
                      {freq.label}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4B3224]">
                      {freq.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits of Homa — Royal Centered Cards (3 + 2 balanced!) */}
            <div className="pt-2 space-y-6">
              <h3 className="text-center font-display text-lg sm:text-xl font-bold text-[#7E0D1B]">
                Benefits of {shortDeity} Homa
              </h3>
              <div className="flex flex-wrap justify-center gap-x-5 gap-y-8 pt-2 max-w-5xl mx-auto">
                {homaInfo.benefits.map((b, idx) => (
                  <div
                    key={b}
                    className="group relative flex flex-col items-center text-center w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-0.9rem)] rounded-2xl border-2 border-[#E5C98E] bg-gradient-to-b from-[#FFFDF8] to-[#FFF2D4] px-5 pt-8 pb-5 shadow-[0_14px_30px_-16px_rgba(120,74,22,0.38)] transition-all duration-200 hover:-translate-y-1 hover:border-[#C89234]"
                  >
                    <span className="absolute -top-5 left-1/2 -translate-x-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#FFF9F0] crimson-cta-gradient text-[#FFE08A] text-xs font-bold tabular-nums shadow-md transition-transform duration-200 group-hover:scale-110">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm font-medium leading-relaxed text-[#3D261A]">
                      {b}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Royal Crimson Sacred Mantra Banner */}
            <div className="mx-auto max-w-3xl rounded-[24px] border-2 border-[#E5BC64] crimson-cta-gradient px-6 sm:px-10 py-6 text-center shadow-[0_18px_42px_-16px_rgba(126,13,27,0.5)]">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFE08A]">
                Sacred Mantra
              </p>
              <p className="mt-1.5 font-display italic text-xl sm:text-2xl font-bold text-[#FFF6DE]">
                {homaInfo.mantra}
              </p>
              <div
                className="mx-auto my-3 h-px w-28 bg-gradient-to-r from-transparent via-[#E5BC64]/80 to-transparent"
                aria-hidden="true"
              />
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#FFF0DC]/95 max-w-2xl mx-auto">
                <strong className="text-[#FFE08A]">What you receive:</strong>{' '}
                {homaInfo.receiveNote}
              </p>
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

      {/* Add-to-Cart Confirmation Sidebar — matches AstroVed cart UI */}
      {cartConfirmOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setCartConfirmOpen(false)}
            aria-hidden="true"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Item added to cart"
            className="relative z-10 flex h-full w-full max-w-[340px] flex-col bg-[#EEEEFF] shadow-2xl p-6 overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setCartConfirmOpen(false)}
              aria-label="Close"
              className="self-start inline-flex h-8 w-8 items-center justify-center text-[#999] hover:text-[#333] text-xl font-light cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex-1 flex flex-col items-center justify-center text-center px-2">
              <div className="mb-3 flex items-center justify-center gap-2.5">
                <span className="relative inline-flex">
                  <ShoppingBag className="h-8 w-8 text-[#333]" strokeWidth={1.6} />
                  <CheckCircle2 className="absolute -top-1.5 -right-2 h-5 w-5 text-[#16A34A] fill-white" />
                </span>
                <p className="text-[17px] font-bold text-[#222] leading-snug text-left">
                  The item has been added to
                  <br />
                  your cart.
                </p>
              </div>

              <div className="mt-5 flex flex-col items-center gap-3 w-full max-w-[200px]">
                <button
                  type="button"
                  onClick={() => setCartConfirmOpen(false)}
                  className="w-full py-2.5 px-5 border border-[#C8C8C8] bg-[#F5F5F5] hover:bg-white text-[14px] font-medium text-[#222] rounded-sm shadow-xs cursor-pointer transition-colors"
                >
                  Keep Shopping
                </button>
                <a
                  href={
                    process.env.NEXT_PUBLIC_ASTROVED_SHOPPING_CART_URL?.trim() ||
                    'https://www.astroved.com/shoppingcart.aspx'
                  }
                  className="inline-flex w-full min-h-[44px] items-center justify-center rounded-full bg-[#5B65F5] hover:bg-[#4953E0] text-[14px] font-bold uppercase tracking-wider text-white shadow-md transition-colors"
                >
                  CHECKOUT
                </a>
              </div>

              {/* Cart details fetched from NEXT_PUBLIC_ASTROVED_CART_FETCH_URL */}
              <div className="mt-6 w-full text-center text-xs text-[#555]">
                {isCartLoading ? (
                  <p>Loading cart details...</p>
                ) : cartFetchHtml ? (
                  <div
                    className="rounded-lg bg-white/80 p-3 text-left text-xs text-[#222] max-h-48 overflow-y-auto border border-[#DDD]"
                    dangerouslySetInnerHTML={{ __html: cartFetchHtml }}
                  />
                ) : activeProduct ? (
                  <p className="text-[#444]">
                    {activeProduct.productName}
                    {resolvedPrice.sellingPrice !== null
                      ? ` — ${resolvedPrice.currencySymbol}${resolvedPrice.sellingPrice}`
                      : ''}
                  </p>
                ) : null}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Mobile Floating Contextual Ritual CTA Pill */}
      <div className="lg:hidden fixed bottom-4 inset-x-0 z-40 flex justify-center px-4 pb-[env(safe-area-inset-bottom)] pointer-events-none">
        <button
          type="button"
          onClick={() => {
            if (activeSection === 'pooja-details') jumpToPackage('pooja');
            else if (activeSection === 'abhishekam-details') jumpToPackage('abhishekam');
            else if (activeSection === 'homa-details') jumpToPackage('homa');
            else jumpToPackage(activeRitual);
          }}
          className="pointer-events-auto inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-[#E5BC64] crimson-cta-gradient px-7 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-[0_14px_30px_-8px_rgba(126,13,27,0.6)] cursor-pointer transition-transform active:scale-95"
        >
          <span>
            {activeSection === 'pooja-details'
              ? 'Start Your Pooja Ritual'
              : activeSection === 'abhishekam-details'
                ? 'Start Your Abhishekam Ritual'
                : activeSection === 'homa-details'
                  ? 'Start Your Homa Ritual'
                  : 'Start Your Ritual'}
          </span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </button>
      </div>
    </div>
  );
}
