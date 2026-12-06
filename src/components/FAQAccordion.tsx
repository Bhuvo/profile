import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { FAQItem } from '../data/faq';

interface FAQAccordionProps {
  items: FAQItem[];
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ items }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="studio-card rounded-2xl overflow-hidden transition-colors"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer"
            >
              <span className="font-display text-base sm:text-lg font-semibold text-[#F8FAFC]">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#A78BFA] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#06B6D4]' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${item.id}`}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-[#A1A1AA] leading-relaxed border-t border-[rgba(255,255,255,0.08)]">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
