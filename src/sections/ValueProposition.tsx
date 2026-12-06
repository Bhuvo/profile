import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Code2, FolderKanban, Target } from 'lucide-react';
import { FeatureCard } from '../components/FeatureCard';
import { SectionHeading } from '../components/SectionHeading';
import { siteConfig, type ValuePropCard } from '../data/siteConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const ICON_MAP: Record<ValuePropCard['icon'], React.ReactNode> = {
  badge: <BadgeCheck className="w-5 h-5 text-[#A78BFA]" />,
  folder: <FolderKanban className="w-5 h-5 text-[#06B6D4]" />,
  target: <Target className="w-5 h-5 text-[#8B5CF6]" />,
  code: <Code2 className="w-5 h-5 text-[#06B6D4]" />
};

export const ValueProposition: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="value-prop"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-t border-[rgba(255,255,255,0.1)]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Why A Portfolio Matters"
          title={siteConfig.valueProposition.heading}
          subtitle={siteConfig.valueProposition.description}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.valueProposition.cards.map((card, idx) => (
            <motion.div
              key={card.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <FeatureCard
                number={card.number}
                title={card.title}
                description={card.description}
                icon={ICON_MAP[card.icon]}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
