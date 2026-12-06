import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Palette, Plug, Rocket, ShieldCheck, Smartphone } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { profile, type ProcessStep } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const PROCESS_ICON: Record<ProcessStep['icon'], React.ReactNode> = {
  compass: <Compass className="w-5 h-5 text-[#A78BFA]" />,
  palette: <Palette className="w-5 h-5 text-[#38BDF8]" />,
  smartphone: <Smartphone className="w-5 h-5 text-[#8B5CF6]" />,
  plug: <Plug className="w-5 h-5 text-[#38BDF8]" />,
  shield: <ShieldCheck className="w-5 h-5 text-[#A78BFA]" />,
  rocket: <Rocket className="w-5 h-5 text-[#38BDF8]" />
};

export const DevelopmentProcess: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="process"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-t border-[rgba(148,163,184,0.12)]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Development Process"
          title={profile.process.heading}
          subtitle={profile.process.subtitle}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {profile.process.steps.map((step, idx) => (
            <motion.div
              key={step.stepNumber}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="app-card app-card-hover rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#101525] border border-[rgba(148,163,184,0.18)] flex items-center justify-center">
                    {PROCESS_ICON[step.icon]}
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-[#080A12] border border-[#8B5CF6]/30 text-xs font-mono-tech font-semibold text-[#A78BFA]">
                    STEP {step.stepNumber}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#F8FAFC]">{step.title}</h3>
                <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">{step.description}</p>
              </div>

              <div className="mt-5 h-[2px] w-12 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
