import { motion } from 'framer-motion';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { GENERATED_ASSETS } from '../../config/assets';
import type { TempleProduct } from '../../types/product';
import {
  getCategoryLabel,
  getStartingPrice,
  truncateText,
} from '../../utils/formatters';
import { SacredImage } from '../common/SacredImage';
import { ProductPrice } from './ProductPrice';

interface ProductCardProps {
  product: TempleProduct;
  onSelect: (product: TempleProduct) => void;
  onQuickAdd: (product: TempleProduct) => void;
}

export function ProductCard({
  product,
  onSelect,
  onQuickAdd,
}: ProductCardProps) {
  const starting = getStartingPrice(product);
  const categoryFallback =
    product.category === 'abhishekam'
      ? GENERATED_ASSETS.categoryAbhishekam
      : product.category === 'homa'
        ? GENERATED_ASSETS.categoryHoma
        : GENERATED_ASSETS.categoryPooja;

  const packageCount = product.variations.reduce(
    (sum, v) => sum + (v.subVariations.length > 0 ? v.subVariations.length : 1),
    0
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.28 }}
      className="group flex flex-col rounded-2xl border-2 border-[#DEC07D] dark:border-[#E5B95E]/35 bg-[#FFFBF2] dark:bg-[#135B6B] overflow-hidden temple-card-shadow transition-transform duration-200 hover:-translate-y-1"
    >
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5E4C3] dark:bg-[#196B7D] cursor-pointer text-left"
      >
        <SacredImage
          src={product.imageUrl}
          fallbackSrc={categoryFallback}
          alt={product.productName}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </button>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold text-[#7E0D1B] dark:text-[#F5D88A]">
          {getCategoryLabel(product.category)}
          <span className="mx-1.5 opacity-45">·</span>
          <span className="text-[#6B5041] dark:text-[#D4EEF3] tabular-nums">
            {packageCount} {packageCount === 1 ? 'option' : 'options'}
          </span>
        </p>

        <h3 className="mt-1.5 font-display text-2xl font-bold leading-snug text-[#2D3D6E] dark:text-[#FFF6E5]">
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="text-left hover:text-[#7E0D1B] dark:hover:text-[#F5D88A] transition-colors cursor-pointer"
          >
            {product.productName}
          </button>
        </h3>

        <p className="mt-2 text-xs leading-relaxed text-[#513B2F] dark:text-[#D4EEF3] flex-1">
          {truncateText(
            product.shortDescription || product.departmentName,
            120
          )}
        </p>

        <div className="mt-5 pt-4 border-t border-[#E6CB90]/75 dark:border-[#E5B95E]/20 flex items-end justify-between gap-3">
          <div>
            {starting ? (
              <ProductPrice
                prefix="From"
                sellingPrice={starting.sellingPrice}
                listPrice={starting.listPrice}
                currencySymbol={starting.currencySymbol}
                currencyCode={starting.currencyCode}
                size="md"
              />
            ) : (
              <span className="text-sm text-[#6B5041] dark:text-[#D4EEF3]">
                View packages
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onSelect(product)}
              aria-label={`View details for ${product.productName}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DEC07D] dark:border-[#E5B95E]/35 text-[#2D3D6E] dark:text-[#FFF6E5] hover:border-[#7E0D1B] hover:text-[#7E0D1B] dark:hover:border-[#F5D88A] dark:hover:text-[#F5D88A] transition-colors cursor-pointer"
            >
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onQuickAdd(product)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full crimson-cta-gradient px-4 text-xs font-semibold text-white whitespace-nowrap transition-transform hover:scale-[1.03] cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Add
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
