import { motion } from 'framer-motion';
import { CURRENCY_OPTIONS } from '../../config/productConfig';
import { useCurrency } from '../../context/CurrencyContext';
import type { TempleServiceTab } from '../../hooks/useTempleProducts';

const TABS: Array<{ key: TempleServiceTab; label: string }> = [
  { key: 'all', label: 'All Services' },
  { key: 'abhishekam', label: 'Abhishekam' },
  { key: 'homa', label: 'Homa' },
  { key: 'pooja', label: 'Pooja' },
];

export function TempleServiceTabs({
  activeTab,
  onChange,
}: {
  activeTab: TempleServiceTab;
  onChange: (tab: TempleServiceTab) => void;
}) {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DFC07F]/70 dark:border-[#E5B95E]/20">
      <div
        role="tablist"
        aria-label="Temple ritual categories"
        className="inline-flex items-center gap-1 rounded-full border border-[#DEC07D] dark:border-[#E5B95E]/25 bg-[#FFF8EA] dark:bg-[#1D1231] p-1 overflow-x-auto max-w-full"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(tab.key)}
              className={`relative min-h-[40px] px-5 py-1.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'text-white'
                  : 'text-[#5B1A1F] hover:text-[#7E0D1B] dark:text-[#E7DCF0] dark:hover:text-[#F0CB78]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="temple-active-tab"
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 rounded-full crimson-cta-gradient"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
        <label
          htmlFor="temple-currency"
          className="text-xs font-semibold text-[#5E4234] dark:text-[#D5C3E8]"
        >
          Currency
        </label>
        <select
          id="temple-currency"
          value={currency}
          onChange={(e) => setCurrency(e.target.value as typeof currency)}
          className="h-10 rounded-full border border-[#DEC07D] dark:border-[#E5B95E]/30 bg-white dark:bg-[#1D1231] px-4 text-xs font-semibold text-[#261B16] dark:text-[#FAF2E1] cursor-pointer"
        >
          {CURRENCY_OPTIONS.map((opt) => (
            <option key={opt.code} value={opt.code}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
