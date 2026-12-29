import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ShoppingBag, X } from 'lucide-react';
import { GENERATED_ASSETS } from '../../config/assets';
import { useAccount } from '../../context/AccountContext';
import { useCart } from '../../context/CartContext';
import type { TempleProduct } from '../../types/product';
import { getCategoryLabel } from '../../utils/formatters';
import { Button } from '../common/Button';
import { SacredImage } from '../common/SacredImage';
import { ProductPrice } from './ProductPrice';

interface ProductDetailsDrawerProps {
  product: TempleProduct | null;
  templeSlug: string;
  templeName: string;
  onClose: () => void;
}

export function ProductDetailsDrawer({
  product,
  templeSlug,
  templeName,
  onClose,
}: ProductDetailsDrawerProps) {
  const { addItem } = useCart();
  const { sankalpaProfile } = useAccount();

  const [selectedVarIdx, setSelectedVarIdx] = useState(0);
  const [selectedSubIdx, setSelectedSubIdx] = useState(0);
  const [sankalpaNote, setSankalpaNote] = useState('');

  useEffect(() => {
    setSelectedVarIdx(0);
    setSelectedSubIdx(0);
    const defaultNote = [sankalpaProfile.devoteeName, sankalpaProfile.birthStar]
      .filter(Boolean)
      .join(' · ');
    setSankalpaNote(defaultNote);
  }, [product, sankalpaProfile]);

  const activeVariation = product?.variations[selectedVarIdx];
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
      currencyCode: activeVariation?.currencyCode ?? 'INR',
      currencySymbol: activeVariation?.currencySymbol ?? '₹',
    };
  }, [activeVariation, activeSubVariation]);

  const handleAdd = () => {
    if (!product || !activeVariation || resolvedPrice.sellingPrice === null) {
      return;
    }

    addItem({
      productId: product.productId,
      productName: product.productName,
      templeSlug,
      templeName,
      category: product.category,
      imageUrl: product.imageUrl || activeVariation.imageUrl,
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
    onClose();
  };

  const categoryFallback =
    product?.category === 'abhishekam'
      ? GENERATED_ASSETS.categoryAbhishekam
      : product?.category === 'homa'
        ? GENERATED_ASSETS.categoryHoma
        : GENERATED_ASSETS.categoryPooja;

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#2B1F4A]/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={product.productName}
            className="relative flex w-full max-w-xl flex-col bg-[#FFF8EA] dark:bg-[#36285C] border-l border-[#DEC07D] dark:border-[#E5B95E]/35 shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 h-[68px] border-b border-[#E5C98E] dark:border-[#E5B95E]/25">
              <p className="text-xs font-medium text-[#7E0D1B] dark:text-[#F5D88A]">
                {getCategoryLabel(product.category)} · Product #{product.productId}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#5E1119] dark:text-[#FFF6E5] hover:bg-[#7E0D1B]/10 dark:hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DEC07D] dark:border-[#E5B95E]/30">
                <SacredImage
                  src={product.imageUrl}
                  fallbackSrc={categoryFallback}
                  alt={product.productName}
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <h2 className="font-display text-3xl font-semibold text-[#5E1119] dark:text-[#FFF6E5] leading-tight">
                  {product.productName}
                </h2>
                <p className="mt-1 text-xs text-[#6B4A35] dark:text-[#E2D4F5]">
                  {product.departmentName}
                  {templeName ? ` · ${templeName}` : ''}
                </p>

                <div className="mt-4">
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
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-[#5B2711] dark:text-[#F5D88A] mb-2.5">
                      1. Select {activeVariation.typeName || 'Package'}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {product.variations.map((v, idx) => {
                        const selected = idx === selectedVarIdx;
                        return (
                          <button
                            key={v.variationId}
                            type="button"
                            onClick={() => {
                              setSelectedVarIdx(idx);
                              setSelectedSubIdx(0);
                            }}
                            className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                              selected
                                ? 'border-[#7E0D1B] bg-[#7E0D1B] text-[#FFF8EA] dark:border-[#F5D88A] dark:bg-[#F5D88A] dark:text-[#331F52]'
                                : 'border-[#DEC07D] dark:border-[#E5B95E]/30 bg-white dark:bg-[#463473] text-[#4B2314] dark:text-[#FFF6E5] hover:border-[#7E0D1B] dark:hover:border-[#F5D88A]'
                            }`}
                          >
                            <span className="truncate">{v.name}</span>
                            {selected && <Check className="h-3.5 w-3.5 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {hasSubVariations && activeVariation && (
                    <div>
                      <p className="text-xs font-semibold text-[#5B2711] dark:text-[#F5D88A] mb-2.5">
                        2. Select {activeVariation.subVariations[0]?.typeName || 'Duration'}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {activeVariation.subVariations.map((sv, idx) => {
                          const selected = idx === selectedSubIdx;
                          return (
                            <button
                              key={sv.subVariationId}
                              type="button"
                              onClick={() => setSelectedSubIdx(idx)}
                              className={`min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                                selected
                                  ? 'border-[#7E0D1B] bg-[#7E0D1B] text-[#FFF8EA] dark:border-[#F5D88A] dark:bg-[#F5D88A] dark:text-[#331F52]'
                                  : 'border-[#DEC07D] dark:border-[#E5B95E]/30 bg-white dark:bg-[#463473] text-[#4B2314] dark:text-[#FFF6E5] hover:border-[#7E0D1B] dark:hover:border-[#F5D88A]'
                              }`}
                            >
                              {sv.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div>
                <label
                  htmlFor="sankalpaNote"
                  className="block text-xs font-semibold text-[#5B2711] dark:text-[#F5D88A] mb-2"
                >
                  Sankalpa Name &amp; Nakshatra (Optional)
                </label>
                <input
                  id="sankalpaNote"
                  value={sankalpaNote}
                  onChange={(e) => setSankalpaNote(e.target.value)}
                  placeholder="e.g., Meera Krishnan · Rohini"
                  className="w-full h-11 rounded-lg border border-[#DEC07D] dark:border-[#E5B95E]/35 bg-white dark:bg-[#463473] px-3.5 text-sm text-[#3B1E12] dark:text-[#FFF6E5] placeholder:text-[#8E7768] dark:placeholder:text-[#C8B9E0]"
                />
              </div>

              {(product.shortDescription || product.longDescription) && (
                <div className="pt-4 border-t border-[#E5C98E] dark:border-[#E5B95E]/25 space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#5E1119] dark:text-[#FFF6E5]">
                    About This Ritual
                  </h3>
                  <p className="text-sm leading-relaxed text-[#513B2F] dark:text-[#E2D4F5] whitespace-pre-line">
                    {product.longDescription || product.shortDescription}
                  </p>
                </div>
              )}
            </div>

            <div className="border-t border-[#E5C98E] dark:border-[#E5B95E]/25 p-5 bg-[#FFFDF7] dark:bg-[#41316B] flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] text-[#6B4A35] dark:text-[#E2D4F5]">
                  Selected Package
                </p>
                <ProductPrice
                  sellingPrice={resolvedPrice.sellingPrice}
                  listPrice={resolvedPrice.listPrice}
                  currencySymbol={resolvedPrice.currencySymbol}
                  currencyCode={resolvedPrice.currencyCode}
                  size="md"
                />
              </div>
              <Button
                variant="primary"
                size="lg"
                onClick={handleAdd}
                disabled={resolvedPrice.sellingPrice === null}
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Cart
              </Button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
