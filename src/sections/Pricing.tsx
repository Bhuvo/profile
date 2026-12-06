import React from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import { PricingCard } from '../components/PricingCard';
import { SectionHeading } from '../components/SectionHeading';
import type { PricingPackage } from '../data/pricing';
import { siteConfig } from '../data/siteConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface PricingProps {
  onSelectPackage: (pkg: PricingPackage) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onSelectPackage }) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="pricing"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-t border-[rgba(255,255,255,0.1)]"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Transparent Pricing"
          title={siteConfig.pricing.heading}
          subtitle={siteConfig.pricing.supportingText}
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {siteConfig.pricing.packages.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <PricingCard pkg={pkg} onSelectPackage={onSelectPackage} />
            </motion.div>
          ))}
        </div>

        {/* Clear Scope & Hosting Transparency Notes */}
        <div className="mt-8 rounded-2xl bg-[#10101C] border border-[rgba(255,255,255,0.12)] p-5 sm:p-6 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#06B6D4]">
            <Info className="w-4 h-4" />
            <span>Package Scope &amp; Handover Notes</span>
          </div>
          <ul className="space-y-1.5 text-xs sm:text-sm text-[#A1A1AA]">
            {siteConfig.pricing.scopeNotes.map((note) => (
              <li key={note}>• {note}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
