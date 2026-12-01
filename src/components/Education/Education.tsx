import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, GraduationCap, School } from 'lucide-react';
import { educationEntries } from '../../data/education';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SectionHeading } from '../UI/SectionHeading';
import { SpotlightCard } from '../UI/SpotlightCard';

export const Education: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="education"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#101A2B]/40 border-y border-[#60A5FA]/10"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Education"
          title="ACADEMIC"
          highlight="FOUNDATION"
          subtitle="Strong computer science and academic record anchored by a 90% B.Tech in Computer Science and Engineering."
        />

        <div className="relative pl-6 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-2 sm:before:left-4 before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-[#06B6D4] before:via-[#2563EB] before:to-transparent">
          {educationEntries.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className={`absolute -left-[22px] sm:-left-[30px] top-6 w-3.5 h-3.5 rounded-full border-2 border-[#080D18] ${
                  edu.isPrimary
                    ? 'bg-[#06B6D4] shadow-[0_0_14px_rgba(6,182,212,0.9)]'
                    : 'bg-[#2563EB] shadow-[0_0_10px_rgba(37,99,235,0.75)]'
                }`}
              />

              <SpotlightCard
                className={`p-6 sm:p-8 ${
                  edu.isPrimary
                    ? 'border-[#06B6D4]/40 bg-gradient-to-br from-[#142138]/95 via-[#101A2B]/90 to-[#142138]/90 shadow-[0_18px_45px_rgba(37,99,235,0.2)]'
                    : ''
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-mono-code font-semibold bg-[#2563EB]/20 border border-[#2563EB]/40 text-[#60A5FA]">
                        {edu.code}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono-code text-[#A6B4C8]">
                        <Calendar className="w-3.5 h-3.5 text-[#06B6D4]" />
                        {edu.year}
                      </span>
                      {edu.isPrimary && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-code bg-[#06B6D4]/15 border border-[#06B6D4]/40 text-[#06B6D4]">
                          Primary Engineering Degree
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC] flex items-center gap-2.5">
                      {edu.isPrimary ? (
                        <GraduationCap className="w-6 h-6 text-[#06B6D4] shrink-0" />
                      ) : (
                        <School className="w-5 h-5 text-[#60A5FA] shrink-0" />
                      )}
                      <span>{edu.degreeOrQualification}</span>
                    </h3>

                    <p className="text-sm sm:text-base text-[#A6B4C8]">{edu.institution}</p>
                  </div>

                  {/* Verified Score Highlight */}
                  <div className="shrink-0 flex md:flex-col items-center md:items-end justify-between gap-2 px-5 py-3.5 rounded-2xl bg-[#080D18]/85 border border-[#60A5FA]/20">
                    <span className="text-[11px] font-mono-code uppercase tracking-wider text-[#A6B4C8]">
                      Percentage
                    </span>
                    <span
                      className={`font-display text-2xl sm:text-3xl font-bold ${
                        edu.isPrimary ? 'text-gradient-dotnet' : 'text-[#F8FAFC]'
                      }`}
                    >
                      {edu.percentageDisplay}
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
