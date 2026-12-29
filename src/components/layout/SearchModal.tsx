import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { filterTemples } from '../../services/templeService';
import { RITUAL_CATEGORY_META } from '../../config/productConfig';

export function SearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const matches = useMemo(
    () => filterTemples({ query, sort: 'featured' }).slice(0, 7),
    [query]
  );

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#2B1F4A]/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl rounded-xl bg-[#FFF8EA] dark:bg-[#36285C] border border-[#DEC07D] dark:border-[#E5B95E]/35 shadow-2xl overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Search temples and rituals"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E5C98E] dark:border-[#E5B95E]/25">
              <Search className="h-5 w-5 text-[#7E0D1B] dark:text-[#F5D88A] shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 49 temples, deities, or planetary traditions…"
                className="flex-1 bg-transparent text-base text-[#3B1E12] dark:text-[#FFF6E5] placeholder:text-[#8E7768] dark:placeholder:text-[#C8B9E0] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#5E1119] dark:text-[#FFF6E5] hover:bg-[#7E0D1B]/10 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-5 space-y-5">
              <div>
                <p className="text-xs font-medium text-[#6B4A35] dark:text-[#E2D4F5] mb-2.5">
                  Ritual Categories
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {RITUAL_CATEGORY_META.map((cat) => (
                    <Link
                      key={cat.key}
                      to={`/rituals/${cat.key}`}
                      onClick={onClose}
                      className="rounded-lg border border-[#DEC07D] dark:border-[#E5B95E]/30 px-3 py-2.5 text-sm font-medium text-[#4B2314] dark:text-[#FFF6E5] hover:border-[#7E0D1B] dark:hover:border-[#F5D88A] transition-colors"
                    >
                      {cat.title}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <p className="text-xs font-medium text-[#6B4A35] dark:text-[#E2D4F5]">
                    {query ? 'Matching Temples' : 'Popular Sanctums'}
                  </p>
                  <Link
                    to="/temples"
                    onClick={onClose}
                    className="text-xs font-medium text-[#7E0D1B] dark:text-[#F5D88A] hover:underline"
                  >
                    View all 49
                  </Link>
                </div>

                {matches.length === 0 ? (
                  <p className="py-8 text-center text-sm text-[#6B4A35] dark:text-[#E2D4F5]">
                    No temples match “{query}”. Try searching for Ketu, Ganesha, Lakshmi, or Muruga.
                  </p>
                ) : (
                  <div className="divide-y divide-[#EAD2A2] dark:divide-[#E5B95E]/20">
                    {matches.map((temple) => (
                      <Link
                        key={temple.slug}
                        to={`/temple/${temple.slug}`}
                        onClick={onClose}
                        className="flex items-center justify-between gap-4 py-3 px-2 rounded-lg hover:bg-[#F3E2BC] dark:hover:bg-[#463473] transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#4B2314] dark:text-[#FFF6E5] truncate">
                            {temple.name}
                          </p>
                          <p className="text-xs text-[#6B4A35] dark:text-[#E2D4F5] truncate">
                            {temple.deity} · {temple.tradition}
                            {temple.hasVerifiedDirectApi ? ' · Live Pricing' : ''}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#7E0D1B] dark:text-[#F5D88A]" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
