import React from 'react';
import { motion } from 'framer-motion';
import { Bot, BrainCircuit, Cpu, Sparkles } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const ICON_MAP = {
  sparkles: <Sparkles className="w-5 h-5 text-[#06B6D4]" />,
  cpu: <Cpu className="w-5 h-5 text-[#C4B5FD]" />,
  bot: <Bot className="w-5 h-5 text-[#8B5CF6]" />,
  brain: <BrainCircuit className="w-5 h-5 text-[#3B82F6]" />
};

export const About: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="about"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-t border-[rgba(139,92,246,0.14)]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="About"
          title={profile.about.heading}
          subtitle={profile.title}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Introduction + Developer Command Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-4 text-base text-[#94A3B8] leading-relaxed">
              {profile.about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? 'text-[#F8FAFC] text-lg font-medium' : ''}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="ai-glass rounded-2xl p-5 flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] flex items-center justify-center shrink-0 shadow-[0_10px_28px_rgba(139,92,246,0.35)]">
                <BrainCircuit className="w-7 h-7 text-white" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-bold text-[#F8FAFC]">
                  {profile.name} · {profile.location}
                </p>
                <p className="text-xs font-mono-tech text-[#06B6D4] mt-0.5">
                  GenAI · LLMs · RAG · Agentic Workflows
                </p>
                <p className="text-xs text-[#94A3B8] mt-1">{profile.availability.label}</p>
              </div>
            </div>
          </motion.div>

          {/* Right: 4 Specialty Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profile.about.specialties.map((card, idx) => (
              <motion.div
                key={card.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="ai-glass ai-card-hover rounded-2xl p-6"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0C1020] border border-[rgba(139,92,246,0.25)] flex items-center justify-center mb-4">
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
