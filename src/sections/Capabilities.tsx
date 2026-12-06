import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Bot, CheckCircle2, Cpu, Database } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { profile, type AICapabilityCard } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const CAP_ICON: Record<AICapabilityCard['icon'], React.ReactNode> = {
  cpu: <Cpu className="w-6 h-6 text-[#C4B5FD]" />,
  database: <Database className="w-6 h-6 text-[#06B6D4]" />,
  bot: <Bot className="w-6 h-6 text-[#8B5CF6]" />,
  chart: <BarChart3 className="w-6 h-6 text-[#3B82F6]" />
};

export const Capabilities: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="capabilities"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-t border-[rgba(139,92,246,0.14)]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="AI Capabilities"
          title="Engineering Across the AI Stack."
          subtitle="Core disciplines across LLM application integration, retrieval systems, agentic orchestration, and machine learning engineering."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {profile.capabilities.map((cap, idx) => (
            <motion.div
              key={cap.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="ai-glass ai-card-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="p-3 rounded-2xl bg-[#0C1020] border border-[rgba(139,92,246,0.28)]">
                    {CAP_ICON[cap.icon]}
                  </div>
                  <span className="text-[11px] font-mono-tech text-[#06B6D4]">{cap.code}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                  {cap.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                  {cap.description}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[rgba(139,92,246,0.16)] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {cap.pillars.map((pillar) => (
                  <div
                    key={pillar}
                    className="flex items-center gap-2 text-xs sm:text-sm text-[#F8FAFC] px-3 py-2 rounded-xl bg-[#070710]/75 border border-[rgba(139,92,246,0.16)]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#06B6D4] shrink-0" />
                    <span>{pillar}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
