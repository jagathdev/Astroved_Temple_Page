import { formatPrice, getDiscountPercent } from '../../utils/currency';

interface ProductPriceProps {
  sellingPrice: number | null | undefined;
  listPrice?: number | null | undefined;
  currencySymbol: string;
  currencyCode: string;
  prefix?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function ProductPrice({
  sellingPrice,
  listPrice,
  currencySymbol,
  currencyCode,
  prefix,
  size = 'md',
}: ProductPriceProps) {
  const discount = getDiscountPercent(listPrice, sellingPrice);

  const mainSize =
    size === 'lg'
      ? 'text-2xl font-semibold'
      : size === 'sm'
        ? 'text-sm font-semibold'
        : 'text-lg font-semibold';

  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-nums">
      {prefix && (
        <span className="text-xs text-[#6B5041] dark:text-[#CFC0DF]">{prefix}</span>
      )}
      <span className={`${mainSize} text-[#7E0D1B] dark:text-[#F0CB78]`}>
        {formatPrice(sellingPrice, currencySymbol, currencyCode)}
      </span>
      {discount && listPrice ? (
        <>
          <span className="text-xs line-through text-[#8E7768] dark:text-[#A594B8]">
            {formatPrice(listPrice, currencySymbol, currencyCode)}
          </span>
          <span className="text-xs font-semibold text-[#162B5F] dark:text-[#F5D88A]">
            Save {discount}%
          </span>
        </>
      ) : null}
    </div>
  );
}
