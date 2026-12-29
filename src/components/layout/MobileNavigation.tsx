import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { User, X } from 'lucide-react';
import { CURRENCY_OPTIONS } from '../../config/productConfig';
import { useCurrency } from '../../context/CurrencyContext';
import { useAccount } from '../../context/AccountContext';
import { useTheme } from '../../context/ThemeContext';

const MOBILE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Explore 49 Temples', to: '/temples' },
  { label: 'Abhishekam', to: '/rituals/abhishekam' },
  { label: 'Homa (Fire Lab)', to: '/rituals/homa' },
  { label: 'Pooja', to: '/rituals/pooja' },
  { label: 'Special Services', to: '/rituals/special' },
  { label: 'Design Concepts', to: '/concepts' },
];

export function MobileNavigation({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { currency, setCurrency } = useCurrency();
  const { openAccount } = useAccount();
  const { theme, toggleTheme } = useTheme();

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#2B1F4A]/65 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-0 bottom-0 w-full max-w-xs bg-[#FFF8EA] dark:bg-[#36285C] border-l border-[#DEC07D] dark:border-[#E5B95E]/30 flex flex-col"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between px-6 h-[68px] border-b border-[#E5C98E] dark:border-[#E5B95E]/25">
              <span className="font-display text-xl font-semibold text-[#5E1119] dark:text-[#FFF6E5]">
                AstroVed Temple
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#5E1119] dark:text-[#FFF6E5] hover:bg-[#7E0D1B]/10 dark:hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-1">
              {MOBILE_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={onClose}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#4B2314] dark:text-[#FFF6E5] hover:bg-[#F3E2BC] dark:hover:bg-[#463473]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="border-t border-[#E5C98E] dark:border-[#E5B95E]/25 p-5 space-y-4">
              <div>
                <p className="text-xs font-medium text-[#6B4A35] dark:text-[#E2D4F5] mb-2">
                  Display Currency
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {CURRENCY_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setCurrency(opt.code)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                        currency === opt.code
                          ? 'bg-[#7E0D1B] text-[#FFF8EA] dark:bg-[#F5D88A] dark:text-[#331F52]'
                          : 'bg-[#F3E2BC] text-[#4B2314] dark:bg-[#463473] dark:text-[#E2D4F5]'
                      }`}
                    >
                      {opt.code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="min-h-[42px] rounded-lg border border-[#DEC07D] dark:border-[#E5B95E]/35 px-3 text-xs font-medium text-[#4B2314] dark:text-[#FFF6E5]"
                >
                  {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    openAccount();
                  }}
                  className="min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#7E0D1B] text-[#FFF8EA] dark:bg-[#F5D88A] dark:text-[#331F52] px-3 text-xs font-medium"
                >
                  <User className="h-3.5 w-3.5" />
                  Account
                </button>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
