import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const Experience: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="experience"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#101525]/55 border-t border-[rgba(148,163,184,0.12)]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Experience Timeline"
          title={profile.experience.heading}
          subtitle={profile.experience.subtitle}
        />

        <div className="relative pl-6 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-2 sm:before:left-4 before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-[#8B5CF6] before:via-[#38BDF8] before:to-transparent">
          {profile.experience.entries.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[30px] top-6 w-3.5 h-3.5 rounded-full bg-[#8B5CF6] border-2 border-[#080A12]"
              />

              <div className="app-card app-card-hover rounded-2xl p-6 sm:p-7">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-[rgba(148,163,184,0.12)]">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#38BDF8] mb-1.5">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>{entry.organizationPlaceholder}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                      {entry.jobTitle}
                    </h3>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#080A12] border border-[rgba(148,163,184,0.15)] text-xs font-mono-tech text-[#94A3B8] self-start">
                    <Calendar className="w-3.5 h-3.5 text-[#A78BFA]" />
                    <span>{entry.durationPlaceholder}</span>
                  </span>
                </div>

                <p className="mt-4 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                  {entry.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {entry.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono-tech bg-[#080A12] border border-[rgba(148,163,184,0.15)] text-[#F8FAFC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
