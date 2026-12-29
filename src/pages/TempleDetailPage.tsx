import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  ChevronDown,
  Droplets,
  Flame,
  Heart,
  Info,
  ListChecks,
  RefreshCw,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import {
  PILLAR_ASSETS,
  getAstroVedTempleImage,
  getTempleArtwork,
} from '../config/assets';
import { CURRENCY_OPTIONS } from '../config/productConfig';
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
  HangingLamp,
  LotusEmblem,
  OmEmblem,
  TrustBar,
} from '../components/common/TempleOrnaments';
import { ProductPrice } from '../components/products/ProductPrice';
import { useAccount } from '../context/AccountContext';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { useTempleProducts } from '../hooks/useTempleProducts';
import { getTempleBySlug } from '../services/templeService';
import type { TempleProduct } from '../types/product';

type RitualChoice = 'pooja' | 'abhishekam' | 'homa';

export function TempleDetailPage() {
  const { slug = '' } = useParams();
  const { currency, setCurrency } = useCurrency();
  const { addItem } = useCart();
  const { sankalpaProfile } = useAccount();

  const temple = getTempleBySlug(slug);

  const [activeRitual, setActiveRitual] = useState<RitualChoice>('pooja');
  const [selectedVarIdx, setSelectedVarIdx] = useState(0);
  const [selectedSubIdx, setSelectedSubIdx] = useState(0);
  const [sankalpaNote, setSankalpaNote] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    setActiveRitual('pooja');
    setSelectedVarIdx(0);
    setSelectedSubIdx(0);
    setSankalpaNote(
      [sankalpaProfile.devoteeName, sankalpaProfile.birthStar]
        .filter(Boolean)
        .join(' · ')
    );
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug, sankalpaProfile.devoteeName, sankalpaProfile.birthStar]);

  useEffect(() => {
    setSelectedVarIdx(0);
    setSelectedSubIdx(0);
  }, [activeRitual]);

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

  if (!temple) {
    return (
      <div className="pt-32 pb-24 min-h-[70vh] flex items-center justify-center parchment-bg">
        <Container className="text-center max-w-lg">
          <h1 className="font-display text-4xl font-bold text-[#7E0D1B] dark:text-[#F5D88A]">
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
      sankalpaNote: sankalpaNote.trim() || undefined,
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

  return (
    <div className="parchment-bg">
      {/* Split Hero Banner matching Image 2 (image_f330e33f.png) */}
      <section className="relative pt-[64px] sky-hero-light overflow-hidden border-b-2 border-[#D4A246]/80">
        <HangingLamp className="pointer-events-none hidden sm:block absolute left-3 top-[60px] w-11 h-24 z-10" />
        <HangingLamp className="pointer-events-none hidden sm:block absolute right-3 top-[60px] w-11 h-24 z-10" />

        <Container className="relative z-10 py-10 lg:py-12">
          <div className="mb-4">
            <Breadcrumb
              items={[
                { label: 'Home', to: '/' },
                { label: 'Temples', to: '/temples' },
                { label: temple.name },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.42 }}
              className="lg:col-span-5 flex justify-center lg:justify-start"
            >
              <div className="w-full max-w-[330px] rounded-t-[165px] rounded-b-2xl border-[3px] border-[#D4A246] bg-gradient-to-b from-[#F5D88A] via-[#C8943A] to-[#8F5F18] p-2 shadow-xl">
                <div className="aspect-[1/1.08] w-full overflow-hidden rounded-t-[152px] rounded-b-xl border border-[#FFF4D6]/80 bg-[#4A2F1D] dark:bg-[#493678]">
                  <SacredImage
                    src={getAstroVedTempleImage(temple.slug)}
                    fallbackSrc={getTempleArtwork(temple.slug, temple.imageKey)}
                    alt={`${temple.name} — ${temple.deity}`}
                    loading="eager"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.05 }}
              className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start"
            >
              <div className="flex items-center gap-3 mb-2">
                <OmEmblem className="h-9 w-9" />
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#7E0D1B] dark:text-[#F5D88A]">
                  AstroVed Temple Services
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.06] text-[#7E0D1B] dark:text-[#F5D88A] text-balance">
                {temple.name}
              </h1>

              <p className="mt-2 font-display italic text-xl sm:text-2xl font-semibold text-[#162B5F] dark:text-[#FFF6E5]">
                {temple.deity}
              </p>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3B241A] dark:text-[#EFE4FF] max-w-xl">
                {temple.aboutDescription}
              </p>

              <a
                href="#ritual-packages"
                className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full gold-cta-gradient px-8 py-2.5 text-sm font-bold text-[#3B1E12] transition-transform hover:scale-[1.03]"
              >
                Book Your Divine Ritual
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Anchored Sub-Nav Pill Strip matching Image 2 */}
      <div className="py-5 parchment-bg">
        <Container className="flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center rounded-full border-2 border-[#DEC07D] dark:border-[#E5B95E]/40 bg-[#FFF8EA] dark:bg-[#3B2B63] p-1 shadow-sm">
            {[
              { label: 'About', href: '#temple-about', icon: LotusEmblem },
              { label: 'Packages', href: '#ritual-packages', icon: Sparkles },
              { label: 'Procedure', href: '#ritual-procedure', icon: ListChecks },
              { label: 'Benefits', href: '#temple-benefits', icon: Heart },
            ].map((item, idx) => (
              <a
                key={item.label}
                href={item.href}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  idx === 0
                    ? 'crimson-cta-gradient text-white'
                    : 'text-[#5E1119] dark:text-[#FFF6E5] hover:text-[#7E0D1B] dark:hover:text-[#F5D88A]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </Container>
      </div>

      {/* Interactive Package Configurator (POOJA / ABHISHEKAM / HOMA) matching Images 4, 5, 6 */}
      <section id="ritual-packages" className="py-10 parchment-bg">
        <Container>
          <div className="rounded-[24px] border-2 border-[#D4A246] dark:border-[#E5B95E]/45 bg-[#FFF8EA] dark:bg-[#36285C] p-5 sm:p-8 shadow-lg">
            {/* Centered Crimson Ribbon Title */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-3">
                <GoldFlourish className="hidden sm:block h-5 w-10" />
                <span className="inline-block rounded-full crimson-ribbon px-7 py-1.5 font-display text-xl sm:text-2xl font-bold text-[#FBE09B]">
                  Select Your Ritual Package
                </span>
                <GoldFlourish className="hidden sm:block h-5 w-10" flip />
              </div>
            </div>

            {/* Ritual Type Switcher (Calls Real Live AstroVed API on click!) + Currency */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E5C98E] dark:border-[#E5B95E]/25">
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
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-6 py-2 text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer ${
                        active
                          ? 'crimson-cta-gradient text-white ring-2 ring-[#E5B95E]'
                          : 'bg-[#F3DFB5] dark:bg-[#493678] text-[#5B2711] dark:text-[#FFF6E5] border border-[#D4A246]/70 hover:bg-[#EBD19B] dark:hover:bg-[#57408F]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <label
                  htmlFor="detail-currency"
                  className="text-xs font-semibold text-[#5E3A22] dark:text-[#F5D88A]"
                >
                  Currency
                </label>
                <select
                  id="detail-currency"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as typeof currency)}
                  className="h-10 rounded-full border border-[#D4A246] bg-white dark:bg-[#493678] px-4 text-xs font-bold text-[#3B1E12] dark:text-[#FFF6E5] cursor-pointer"
                >
                  {CURRENCY_OPTIONS.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {!temple.hasVerifiedDirectApi && (
              <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-[#DFC07F] dark:border-[#E5B95E]/35 bg-[#FBF0D9] dark:bg-[#463473] p-3.5 text-xs text-[#4A3224] dark:text-[#F2E9FF]">
                <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#7E0D1B] dark:text-[#F5D88A]" />
                <span>
                  Showing live AstroVed pricing &amp; variation packages for{' '}
                  <strong>{activeRitual.toUpperCase()}</strong> in {currency}. Connect direct product IDs for {temple.name} in <code className="px-1 rounded bg-white/60 dark:bg-white/10">src/config/templeConfig.ts</code> when ready.
                </span>
              </div>
            )}

            {/* Dynamic Live API Variations Panel */}
            {isLoading ? (
              <div className="py-12 text-center animate-pulse space-y-4">
                <div className="h-6 w-56 mx-auto rounded bg-[#EEDAB0] dark:bg-[#4D3B7D]" />
                <div className="flex flex-wrap justify-center gap-3">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-11 w-28 rounded-lg bg-[#F3E2BC] dark:bg-[#4D3B7D]"
                    />
                  ))}
                </div>
              </div>
            ) : isError ? (
              <div className="py-10 text-center space-y-3">
                <AlertCircle className="h-7 w-7 mx-auto text-[#7E0D1B] dark:text-[#F5D88A]" />
                <p className="text-sm font-semibold text-[#5E1119] dark:text-[#FFF6E5]">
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
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#7E0D1B] dark:text-[#F5D88A]">
                      {activeProduct.productName}
                    </h3>
                    <p className="mt-1 text-xs text-[#6B4A35] dark:text-[#E2D4F5]">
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

                {/* Primary Radio Package Chips matching Image 4 */}
                {activeVariation && (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#5B2711] dark:text-[#F5D88A] mb-3">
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
                            className={`flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer ${
                              selected
                                ? 'border-[#7E0D1B] bg-[#7E0D1B] text-white dark:border-[#F5D88A] dark:bg-[#F5D88A] dark:text-[#331F52]'
                                : 'border-[#DFC07F] dark:border-[#E5B95E]/30 bg-white dark:bg-[#463473] text-[#4B2314] dark:text-[#FFF6E5] hover:border-[#7E0D1B] dark:hover:border-[#F5D88A]'
                            }`}
                          >
                            <span
                              className={`h-3.5 w-3.5 shrink-0 rounded-full border-2 flex items-center justify-center ${
                                selected
                                  ? 'border-white dark:border-[#331F52]'
                                  : 'border-[#B8893A] dark:border-[#E5B95E]'
                              }`}
                            >
                              {selected && (
                                <span className="h-1.5 w-1.5 rounded-full bg-white dark:bg-[#331F52]" />
                              )}
                            </span>
                            <span className="truncate">{v.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Secondary Duration Radio Chips for Abhishekam */}
                {hasSubVariations && activeVariation && (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#5B2711] dark:text-[#F5D88A] mb-3">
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
                            className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold tabular-nums transition-all cursor-pointer ${
                              selected
                                ? 'border-[#7E0D1B] bg-[#7E0D1B] text-white dark:border-[#F5D88A] dark:bg-[#F5D88A] dark:text-[#331F52]'
                                : 'border-[#DFC07F] dark:border-[#E5B95E]/30 bg-white dark:bg-[#463473] text-[#4B2314] dark:text-[#FFF6E5] hover:border-[#7E0D1B]'
                            }`}
                          >
                            {sv.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Sankalpa + Live Price + Add to Cart Bar */}
                <div className="pt-5 border-t border-[#E5C98E] dark:border-[#E5B95E]/25 flex flex-col md:flex-row items-stretch md:items-end gap-4">
                  <div className="flex-1">
                    <label
                      htmlFor="sankalpaInput"
                      className="block text-xs font-bold text-[#5B2711] dark:text-[#F5D88A] mb-1.5"
                    >
                      Sankalpa Name &amp; Birth Star (Optional)
                    </label>
                    <input
                      id="sankalpaInput"
                      value={sankalpaNote}
                      onChange={(e) => setSankalpaNote(e.target.value)}
                      placeholder="e.g., Arjun Kumar · Ashwini"
                      className="w-full h-11 rounded-lg border border-[#DEC07D] dark:border-[#E5B95E]/35 bg-white dark:bg-[#463473] px-3.5 text-sm text-[#2B1A13] dark:text-[#FFF6E5] placeholder:text-[#8E7768] dark:placeholder:text-[#C8B9E0]"
                    />
                  </div>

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

      {/* About Temple Section matching Image 2 */}
      <section id="temple-about" className="py-10 parchment-bg">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#7E0D1B] dark:text-[#F5D88A]">
                About {temple.name}
              </h2>
              <p className="text-[15px] leading-[1.75] text-[#352017] dark:text-[#EFE4FF]">
                {temple.aboutDescription}
              </p>
              <div className="pt-2 flex flex-wrap gap-6 text-xs font-bold text-[#6E3B1D] dark:text-[#F5D88A]">
                <span>{temple.tradition}</span>
                <span>·</span>
                <span>{temple.location}</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border-2 border-[#D4A246] shadow-lg">
                <img
                  src={PILLAR_ASSETS.aboutTempleGopuram}
                  alt={temple.name}
                  className="w-full h-auto aspect-[16/9] object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Dynamic Ritual Procedure & Detailed Explanation matching Images 5 & 6 */}
      <section id="ritual-procedure" className="py-10 parchment-bg">
        <Container>
          <div className="rounded-[24px] border-2 border-[#DEC07D] dark:border-[#E5B95E]/35 bg-[#FFF8EA] dark:bg-[#36285C] p-6 sm:p-8 shadow-md space-y-6">
            <div className="text-center">
              <div className="inline-flex items-center gap-3">
                <GoldFlourish className="hidden sm:block h-5 w-10" />
                <span className="inline-block rounded-full crimson-ribbon px-7 py-1.5 font-display text-xl sm:text-2xl font-bold text-[#FBE09B]">
                  {activeRitual === 'abhishekam'
                    ? `${shortDeity} Abhishekam Details`
                    : activeRitual === 'homa'
                      ? `${shortDeity} Homa Details`
                      : `${shortDeity} Pooja Procedure`}
                </span>
                <GoldFlourish className="hidden sm:block h-5 w-10" flip />
              </div>
            </div>

            {activeRitual === 'abhishekam' && (
              <div className="space-y-5">
                {abhishekamMediums.map((item) => (
                  <div
                    key={item.name}
                    className="pb-4 border-b border-[#EAD2A2] dark:border-[#E5B95E]/20 last:border-b-0 last:pb-0"
                  >
                    <h3 className="text-base font-bold text-[#7E0D1B] dark:text-[#F5D88A]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#3D261A] dark:text-[#EFE4FF]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {activeRitual === 'homa' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-[#7E0D1B] dark:text-[#F5D88A]">
                    {homaInfo.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3D261A] dark:text-[#EFE4FF]">
                    {homaInfo.intro}
                  </p>
                </div>

                <div>
                  <h4 className="text-base font-bold text-[#162B5F] dark:text-[#F5D88A] mb-3">
                    Frequency of the Homa
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {homaInfo.frequencies.map((freq) => (
                      <div
                        key={freq.label}
                        className="rounded-xl border border-[#E5C98E] dark:border-[#E5B95E]/25 bg-white dark:bg-[#463473] p-4"
                      >
                        <p className="text-sm font-bold text-[#7E0D1B] dark:text-[#F5D88A]">
                          {freq.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#4B3224] dark:text-[#EFE4FF]">
                          {freq.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7 space-y-2">
                    <h4 className="text-base font-bold text-[#162B5F] dark:text-[#F5D88A]">
                      Benefits of {shortDeity} Homa
                    </h4>
                    <ul className="space-y-1.5 text-sm text-[#3D261A] dark:text-[#EFE4FF] list-disc pl-5">
                      {homaInfo.benefits.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    <p className="pt-3 text-sm font-bold text-[#7E0D1B] dark:text-[#F5D88A]">
                      Mantra: <span className="font-display italic text-lg">{homaInfo.mantra}</span>
                    </p>
                    <p className="pt-1 text-xs leading-relaxed text-[#4B3224] dark:text-[#DFD0F5]">
                      <strong>What you receive:</strong> {homaInfo.receiveNote}
                    </p>
                  </div>
                  <div className="lg:col-span-5">
                    <div className="overflow-hidden rounded-xl border-2 border-[#D4A246]">
                      <img
                        src={PILLAR_ASSETS.ritualProcedurePhoto}
                        alt="Priest performing traditional temple ritual"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeRitual === 'pooja' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <h3 className="text-lg font-bold text-[#7E0D1B] dark:text-[#F5D88A]">
                    {poojaInfo.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#3D261A] dark:text-[#EFE4FF]">
                    {poojaInfo.intro}
                  </p>
                  <div className="space-y-3 pt-1">
                    {poojaInfo.steps.map((step, i) => (
                      <div key={step.title} className="flex gap-3">
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full gold-cta-gradient text-xs font-bold text-[#3B1E12] tabular-nums">
                          {i + 1}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#162B5F] dark:text-[#F5D88A]">
                            {step.title}
                          </p>
                          <p className="text-xs leading-relaxed text-[#4B3224] dark:text-[#EFE4FF]">
                            {step.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-xl border-2 border-[#D4A246]">
                    <img
                      src={PILLAR_ASSETS.ritualProcedurePhoto}
                      alt="Vedic temple Pooja procedure"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Benefits of Worship Medallion Panel matching Image 2 */}
      <section id="temple-benefits" className="py-10 parchment-bg">
        <Container>
          <div className="rounded-[24px] border-2 border-[#DEC07D] dark:border-[#E5B95E]/35 bg-[#FFF8EA] dark:bg-[#36285C] p-6 sm:p-8 shadow-md">
            <div className="text-center mb-7">
              <div className="inline-flex items-center gap-3">
                <GoldFlourish className="hidden sm:block h-5 w-10" />
                <span className="inline-block rounded-full crimson-ribbon px-7 py-1.5 font-display text-xl sm:text-2xl font-bold text-[#FBE09B]">
                  Benefits of {shortDeity} Worship
                </span>
                <GoldFlourish className="hidden sm:block h-5 w-10" flip />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E6CB90] dark:divide-[#E5B95E]/25">
              {temple.benefits.map((b) => (
                <div key={b.title} className="px-5 py-4 text-center flex flex-col items-center">
                  <div className="h-14 w-14 rounded-full bg-[#F5D692]/80 dark:bg-[#4F3B82] border border-[#D4A246] flex items-center justify-center text-[#7E0D1B] dark:text-[#F5D88A] mb-3">
                    <LotusEmblem className="h-6 w-8" />
                  </div>
                  <h3 className="text-sm font-bold text-[#7E0D1B] dark:text-[#F5D88A]">
                    {b.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4C3428] dark:text-[#EFE4FF]">
                    {b.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ Accordion */}
      <section className="py-8 parchment-bg">
        <Container className="max-w-4xl">
          <div className="text-center mb-6">
            <span className="inline-block rounded-full crimson-ribbon px-7 py-1.5 font-display text-xl font-bold text-[#FBE09B]">
              Frequently Asked Questions
            </span>
          </div>
          <div className="divide-y divide-[#E5C98E] dark:divide-[#E5B95E]/25 rounded-2xl border-2 border-[#DEC07D] dark:border-[#E5B95E]/35 bg-[#FFF8EA] dark:bg-[#36285C] overflow-hidden">
            {temple.faqs.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-bold text-[#162B5F] dark:text-[#FFF6E5]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#7E0D1B] dark:text-[#F5D88A] transition-transform ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-xs sm:text-sm leading-relaxed text-[#4C3428] dark:text-[#EFE4FF]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <div className="py-10">
        <TrustBar />
      </div>
    </div>
  );
}
