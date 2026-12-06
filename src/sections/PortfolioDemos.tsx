import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { DemoCard } from '../components/DemoCard';
import { SectionHeading } from '../components/SectionHeading';
import { siteConfig } from '../data/siteConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const PortfolioDemos: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const scrollToEnquiry = () => {
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="demos"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-t border-[rgba(255,255,255,0.1)]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="OUR LIVE DEMOS"
          title="Explore Our Portfolio Designs"
          subtitle="From Python developers to Flutter engineers and AI innovators, explore professionally crafted portfolio experiences designed to make your skills stand out."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {siteConfig.demos.map((demo, idx) => (
            <motion.div
              key={demo.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <DemoCard demo={demo} />
            </motion.div>
          ))}
        </div>

        {/* Conversion CTA below Demo Cards */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4 }}
          className="mt-10 rounded-3xl studio-card p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 border border-[rgba(139,92,246,0.28)]"
        >
          <div className="text-center sm:text-left">
            <p className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
              Want a portfolio like this?
            </p>
            <p className="text-sm text-[#A1A1AA] mt-1">
              Choose your preferred design style and share your profile details to get started.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToEnquiry}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white shadow-[0_12px_30px_rgba(139,92,246,0.35)] hover:brightness-110 transition-all cursor-pointer shrink-0"
          >
            <span>Build My Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
