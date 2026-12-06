import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../components/SectionHeading';
import { siteConfig } from '../data/siteConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const Process: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="process"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#10101C]/60 border-t border-[rgba(255,255,255,0.1)]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="How It Works"
          title={siteConfig.process.heading}
          subtitle={siteConfig.process.subtitle}
        />

        <div className="relative grid grid-cols-1 md:grid-cols-5 gap-4">
          {siteConfig.process.steps.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="studio-card studio-card-hover rounded-2xl p-5 flex flex-col justify-between relative"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-2.5 py-1 rounded-lg bg-[#080810] border border-[#8B5CF6]/35 text-[11px] font-mono-tech font-semibold text-[#A78BFA]">
                    {step.step}
                  </span>
                  {idx < siteConfig.process.steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden md:block h-[2px] flex-1 bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] opacity-55"
                    />
                  )}
                </div>

                <h3 className="font-display text-base font-bold text-[#F8FAFC]">{step.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
