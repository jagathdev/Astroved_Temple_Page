import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumb({
  items,
  invert = false,
}: {
  items: BreadcrumbItem[];
  invert?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            {idx > 0 && (
              <ChevronRight
                className={`h-3.5 w-3.5 ${
                  invert ? 'text-[#DFBF7D]/60' : 'text-[#8C7F95] dark:text-[#8E7F9C]'
                }`}
                aria-hidden="true"
              />
            )}
            {item.to && !isLast ? (
              <Link
                to={item.to}
                className={`transition-colors hover:underline whitespace-nowrap ${
                  invert
                    ? 'text-[#E3DAE8] hover:text-[#DFBF7D]'
                    : 'text-[#5E5368] hover:text-[#241033] dark:text-[#B9ADC5] dark:hover:text-[#DFBF7D]'
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current={isLast ? 'page' : undefined}
                className={`font-medium ${
                  invert
                    ? 'text-[#DFBF7D]'
                    : 'text-[#241033] dark:text-[#F7F3EB]'
                }`}
              >
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
