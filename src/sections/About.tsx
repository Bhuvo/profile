import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Server, Sparkles, Workflow } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { profile, type AboutHighlight } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const ICON_MAP: Record<AboutHighlight['icon'], React.ReactNode> = {
  server: <Server className="w-5 h-5 text-[#3B82F6]" />,
  sparkles: <Sparkles className="w-5 h-5 text-[#22D3EE]" />,
  workflow: <Workflow className="w-5 h-5 text-[#22D3EE]" />,
  cpu: <Cpu className="w-5 h-5 text-[#3B82F6]" />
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
          subtitle={profile.professionalHeadline}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Narrative + Sample Stats */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-4 text-base text-[#94A3B8] leading-relaxed">
              {profile.about.paragraphs.map((p, idx) => (
                <p key={idx} className={idx === 0 ? 'text-[#F8FAFC] text-lg font-medium' : ''}>
                  {p}
                </p>
              ))}
            </div>

            {/* Clearly marked sample statistics */}
            <div className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#0D1320] p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono-tech uppercase tracking-wider text-[#22D3EE]">
                  {profile.about.sampleStatsLabel}
                </span>
                <span className="text-[11px] font-mono-tech text-[#94A3B8]">
                  Demo Snapshot
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {profile.about.sampleStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-[#111827] border border-[rgba(148,163,184,0.14)] p-3.5 text-center"
                  >
                    <p className="text-2xl sm:text-3xl font-extrabold text-gradient-cyan-blue">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#F8FAFC]">{stat.label}</p>
                    <p className="mt-0.5 text-[10px] text-[#94A3B8] hidden sm:block">
                      {stat.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: 4 Highlight Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profile.about.highlights.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="surface-card surface-card-hover rounded-2xl p-6"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0D1320] border border-[rgba(148,163,184,0.16)] flex items-center justify-center mb-4">
                  {ICON_MAP[item.icon]}
                </div>
                <h3 className="text-base font-semibold text-[#F8FAFC]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
