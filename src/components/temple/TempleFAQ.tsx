import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { Temple } from '../../types/temple';
import { Container } from '../common/Container';
import { OrnamentalDivider } from '../common/TempleOrnaments';

export function TempleFAQ({ temple }: { temple: Temple }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="temple-faq" className="py-12 parchment-bg">
      <Container className="max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#7E0D1B] dark:text-[#F0CB78]">
            Frequently Asked Questions
          </h2>
          <OrnamentalDivider className="mt-3 max-w-xs mx-auto" />
        </div>

        <div className="divide-y divide-[#E5C98E] dark:divide-[#E5B95E]/20 rounded-2xl border-2 border-[#DEC07D] dark:border-[#E5B95E]/30 bg-[#FFF8EA] dark:bg-[#1D1231] overflow-hidden temple-card-shadow">
          {temple.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer hover:bg-[#F7E8CA]/50 dark:hover:bg-[#271842] transition-colors"
                >
                  <span className="text-sm sm:text-[15px] font-bold text-[#162B5F] dark:text-[#FAF2E1]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#7E0D1B] dark:text-[#F0CB78] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-[#4C3428] dark:text-[#CFC0DF]">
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
