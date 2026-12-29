import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { HOME_FAQS } from '../../config/homeTemples';
import { Container } from '../common/Container';
import { GoldFlourish } from '../common/TempleOrnaments';

export function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="temple-faq" className="py-10 lg:py-12 parchment-bg">
      <Container className="max-w-4xl px-3 sm:px-6 lg:px-8">
        <div className="text-center mb-7 sm:mb-8">
          <div className="flex items-center justify-center gap-3">
            <GoldFlourish className="hidden sm:block h-5 w-11" />
            <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#8E1A26] dark:text-[#FFE08A] text-balance">
              Frequently Asked Questions
            </h2>
            <GoldFlourish className="hidden sm:block h-5 w-11" flip />
          </div>
          <p className="mt-2 text-xs sm:text-sm font-medium text-[#5A3F31] dark:text-[#D8F2F7]">
            Everything you need to know before beginning your temple ritual
          </p>
        </div>

        {/* Individual separated FAQ cards in project Vermilion & Gold palette */}
        <div className="flex flex-col gap-3.5 sm:gap-4">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border-2 bg-white dark:bg-[#196B7D] shadow-[0_10px_26px_-16px_rgba(120,74,22,0.32)] transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-[#C89234] dark:border-[#F6CB6B]'
                    : 'border-[#E5BC64]/75 dark:border-[#F6CB6B]/35 hover:border-[#C89234] dark:hover:border-[#F6CB6B]/70'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 sm:px-7 py-4 sm:py-5 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums transition-colors duration-200 ${
                        isOpen
                          ? 'gold-cta-gradient text-[#3B180E]'
                          : 'bg-[#FFF3DB] text-[#8E1A26] border border-[#E5BC64]/80'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-[15px] sm:text-[17px] font-semibold text-[#2B1B14] leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                      isOpen
                        ? 'crimson-cta-gradient text-white'
                        : 'bg-[#FFF3DB] text-[#8E1A26]'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" strokeWidth={2.2} />
                    ) : (
                      <Plus className="h-4 w-4" strokeWidth={2.2} />
                    )}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="pl-[68px] sm:pl-[76px] pr-5 sm:pr-7 pb-5 text-xs sm:text-sm leading-relaxed text-[#523A2D]">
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
  );
}
