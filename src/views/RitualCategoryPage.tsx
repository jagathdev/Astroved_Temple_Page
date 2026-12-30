'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { Container } from '../components/common/Container';
import { TrustBar } from '../components/common/TempleOrnaments';
import { ProductDetailsDrawer } from '../components/products/ProductDetailsDrawer';
import { TempleProductGrid } from '../components/temple/TempleProductGrid';
import {
  CURRENCY_OPTIONS,
  GLOBAL_RITUAL_PRODUCT_IDS,
  RITUAL_CATEGORY_META,
} from '../config/productConfig';
import { useCurrency } from '../context/CurrencyContext';
import { useProductsByIds } from '../hooks/useProducts';
import type { RitualCategory, TempleProduct } from '../types/product';

function isValidCategory(value: string): value is RitualCategory {
  return (
    value === 'abhishekam' ||
    value === 'homa' ||
    value === 'pooja' ||
    value === 'special'
  );
}

export function RitualCategoryPage() {
  const params = useParams<{ category?: string }>();
  const category = Array.isArray(params?.category) ? params.category[0] : (params?.category ?? 'abhishekam');
  const resolvedCategory: RitualCategory = isValidCategory(category)
    ? category
    : 'abhishekam';
  const meta =
    RITUAL_CATEGORY_META.find((c) => c.key === resolvedCategory) ??
    RITUAL_CATEGORY_META[0];
  const { currency, setCurrency } = useCurrency();
  const [selectedProduct, setSelectedProduct] = useState<TempleProduct | null>(
    null
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [resolvedCategory]);

  const productIds = GLOBAL_RITUAL_PRODUCT_IDS[resolvedCategory];
  const {
    data: products = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useProductsByIds(productIds, currency, resolvedCategory, true);

  return (
    <div className="pt-14 parchment-bg">
      <section className="sky-hero-light border-b border-[#E0BE78]/60 dark:border-[#E5B95E]/20">
        <Container className="py-12 lg:py-14 text-center flex flex-col items-center">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Rituals', to: '/rituals/abhishekam' },
              { label: meta.title },
            ]}
          />
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-[#7E0D1B] dark:text-[#F5D88A]">
            {meta.subtitle}
          </p>
          <h1 className="mt-1 font-display text-4xl sm:text-5xl font-bold text-[#7E0D1B] dark:text-[#FFF6E5]">
            {meta.title} Services
          </h1>
          <p className="mt-2.5 text-sm sm:text-base font-medium text-[#3C281E] dark:text-[#D4EEF3] max-w-xl">
            {meta.description}
          </p>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#DFC07F]/70 dark:border-[#E5B95E]/20">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
              {RITUAL_CATEGORY_META.map((item) => {
                const active = item.key === resolvedCategory;
                return (
                  <Link
                    key={item.key}
                    href={`/rituals/${item.key}`}
                    className={`min-h-[40px] inline-flex items-center rounded-full px-5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${active
                      ? 'crimson-cta-gradient text-white'
                      : 'bg-[#FFF8EA] dark:bg-[#196B7D] text-[#5B1A1F] dark:text-[#FFF6E5] border border-[#DEC07D] dark:border-[#E5B95E]/30 hover:border-[#7E0D1B] dark:hover:border-[#F5D88A]'
                      }`}
                  >
                    {item.title}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
              <label
                htmlFor="ritual-currency"
                className="text-xs font-semibold text-[#5E4234] dark:text-[#D5C3E8]"
              >
                Currency
              </label>
              <select
                id="ritual-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as typeof currency)}
                className="h-10 rounded-full border border-[#DEC07D] dark:border-[#E5B95E]/30 bg-white dark:bg-[#196B7D] px-4 text-xs font-semibold text-[#261B16] dark:text-[#FFF6E5] cursor-pointer"
              >
                {CURRENCY_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <TempleProductGrid
            products={products}
            isLoading={isLoading}
            isError={isError}
            errorMessage={error instanceof Error ? error.message : undefined}
            onRetry={() => refetch()}
            onSelect={(p) => setSelectedProduct(p)}
            onQuickAdd={(p) => setSelectedProduct(p)}
          />
        </Container>
      </section>

      <div className="pb-14">
        <TrustBar />
      </div>

      <ProductDetailsDrawer
        product={selectedProduct}
        templeSlug={
          selectedProduct?.productName.toLowerCase().includes('lakshmi')
            ? 'lakshmi-narayan'
            : selectedProduct?.productName.toLowerCase().includes('vyasa') ||
              selectedProduct?.productName.toLowerCase().includes('draup')
              ? 'vyasa-draupadi'
              : 'ketu'
        }
        templeName={
          selectedProduct?.productName.toLowerCase().includes('lakshmi')
            ? 'Lakshmi Narayana Temple'
            : selectedProduct?.productName.toLowerCase().includes('vyasa') ||
              selectedProduct?.productName.toLowerCase().includes('draup')
              ? 'Vyasa Draupadi Temple'
              : 'Ketu Bhagavan Temple'
        }
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
