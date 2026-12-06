import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Palette, Rocket, Smartphone, Tag, Terminal } from 'lucide-react';
import { FeatureCard } from '../components/FeatureCard';
import { SectionHeading } from '../components/SectionHeading';
import { siteConfig, type WhyChooseItem } from '../data/siteConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const ICON_MAP: Record<WhyChooseItem['icon'], React.ReactNode> = {
  terminal: <Terminal className="w-5 h-5 text-[#06B6D4]" />,
  palette: <Palette className="w-5 h-5 text-[#A78BFA]" />,
  smartphone: <Smartphone className="w-5 h-5 text-[#06B6D4]" />,
  tag: <Tag className="w-5 h-5 text-[#8B5CF6]" />,
  code: <Code2 className="w-5 h-5 text-[#06B6D4]" />,
  rocket: <Rocket className="w-5 h-5 text-[#A78BFA]" />
};

export const WhyChooseUs: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="why-us"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#10101C]/60 border-t border-[rgba(255,255,255,0.1)]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Why Choose DevFolio Studio?"
          title={siteConfig.whyChooseUs.heading}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {siteConfig.whyChooseUs.items.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <FeatureCard
                number={item.number}
                title={item.title}
                description={item.description}
                icon={ICON_MAP[item.icon]}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
