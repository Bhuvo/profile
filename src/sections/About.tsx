import React from 'react';
import { motion } from 'framer-motion';
import { Gauge, Layers, Layout, Plug, Smartphone } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const ICON_MAP = {
  layers: <Layers className="w-5 h-5 text-[#A78BFA]" />,
  layout: <Layout className="w-5 h-5 text-[#38BDF8]" />,
  plug: <Plug className="w-5 h-5 text-[#8B5CF6]" />,
  gauge: <Gauge className="w-5 h-5 text-[#38BDF8]" />
};

export const About: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="about"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-t border-[rgba(148,163,184,0.12)]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="About"
          title={profile.about.heading}
          subtitle={profile.headline}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Narrative + Abstract Mobile Engineering Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-4 text-base text-[#94A3B8] leading-relaxed">
              {profile.about.descriptionParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? 'text-[#F8FAFC] text-lg font-medium' : ''}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Abstract Mobile Studio Workspace Card (no stock photography) */}
            <div className="app-card rounded-2xl p-5 flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#38BDF8] flex items-center justify-center shrink-0 shadow-[0_10px_28px_rgba(139,92,246,0.35)]">
                <Smartphone className="w-7 h-7 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#F8FAFC]">
                  {profile.name} · {profile.title}
                </p>
                <p className="text-xs font-mono-tech text-[#38BDF8] mt-0.5">
                  Flutter · Dart · Firebase · Clean Architecture
                </p>
                <p className="text-xs text-[#94A3B8] mt-1">
                  Based in {profile.location} · {profile.availability.label}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: 4 Feature Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profile.about.featureCards.map((card, idx) => (
              <motion.div
                key={card.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="app-card app-card-hover rounded-2xl p-6"
              >
                <div className="w-10 h-10 rounded-xl bg-[#101525] border border-[rgba(148,163,184,0.16)] flex items-center justify-center mb-4">
                  {ICON_MAP[card.icon]}
                </div>
                <h3 className="font-display text-base font-bold text-[#F8FAFC]">{card.title}</h3>
                <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
