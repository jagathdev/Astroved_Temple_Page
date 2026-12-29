import { AlertCircle, RefreshCw } from 'lucide-react';
import type { TempleProduct } from '../../types/product';
import { Button } from '../common/Button';
import { ProductCard } from '../products/ProductCard';
import { ProductSkeleton } from '../products/ProductSkeleton';

interface TempleProductGridProps {
  products: TempleProduct[];
  isLoading: boolean;
  isError: boolean;
  errorMessage?: string;
  onRetry: () => void;
  onSelect: (product: TempleProduct) => void;
  onQuickAdd: (product: TempleProduct) => void;
}

export function TempleProductGrid({
  products,
  isLoading,
  isError,
  errorMessage,
  onRetry,
  onSelect,
  onQuickAdd,
}: TempleProductGridProps) {
  if (isLoading) {
    return <ProductSkeleton count={3} />;
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-[#DEC07D] dark:border-[#E5B95E]/30 bg-[#FFF8EA] dark:bg-[#36285C] py-14 px-6 text-center">
        <AlertCircle className="h-7 w-7 mx-auto text-[#7E0D1B] dark:text-[#F5D88A] mb-3" />
        <p className="font-display text-2xl font-semibold text-[#5E1119] dark:text-[#FFF6E5]">
          Unable to load live ritual packages
        </p>
        <p className="mt-2 text-sm text-[#5B3E2F] dark:text-[#E2D4F5] max-w-md mx-auto">
          {errorMessage || 'The AstroVed product service did not respond in time. Please retry.'}
        </p>
        <Button variant="primary" size="sm" className="mt-6" onClick={onRetry}>
          <RefreshCw className="h-3.5 w-3.5" />
          Retry Request
        </Button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="rounded-xl border border-[#DEC07D] dark:border-[#E5B95E]/30 bg-[#FFF8EA] dark:bg-[#36285C] py-14 px-6 text-center">
        <p className="font-display text-2xl font-semibold text-[#5E1119] dark:text-[#FFF6E5]">
          No rituals available for this tab yet
        </p>
        <p className="mt-2 text-sm text-[#5B3E2F] dark:text-[#E2D4F5]">
          Try switching to All Services or exploring another ritual category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.productId}
          product={product}
          onSelect={onSelect}
          onQuickAdd={onQuickAdd}
        />
      ))}
    </div>
  );
}
