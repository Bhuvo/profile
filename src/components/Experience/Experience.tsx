import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Code2, MapPin, ShieldCheck } from 'lucide-react';
import { getVerifiedExperiences } from '../../data/experience';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SectionHeading } from '../UI/SectionHeading';
import { SpotlightCard } from '../UI/SpotlightCard';

export const Experience: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const verifiedExperiences = getVerifiedExperiences();

  return (
    <section id="experience" className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Experience Timeline"
          title="MY PROFESSIONAL"
          highlight="JOURNEY"
          subtitle="Structured timeline designed for verified C# and .NET software engineering engagements."
        />

        {verifiedExperiences.length > 0 ? (
          <div className="relative pl-6 sm:pl-10 space-y-8 before:content-[''] before:absolute before:left-2 sm:before:left-4 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#2563EB] before:via-[#06B6D4] before:to-transparent">
            {verifiedExperiences.map((entry, idx) => (
              <motion.div
                key={entry.id}
                initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Timeline Marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] sm:-left-[30px] top-6 w-3.5 h-3.5 rounded-full bg-[#06B6D4] border-2 border-[#080D18] shadow-[0_0_12px_rgba(6,182,212,0.85)]"
                />

                <SpotlightCard className="p-6 sm:p-8">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-[#60A5FA]/15">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-mono-code text-[#06B6D4] mb-2">
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>{entry.company}</span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                        {entry.designation}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-3 text-xs font-mono-code text-[#A6B4C8]">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#080D18]/80 border border-[#60A5FA]/15">
                        <Calendar className="w-3.5 h-3.5 text-[#60A5FA]" />
                        {entry.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#080D18]/80 border border-[#60A5FA]/15">
                        <MapPin className="w-3.5 h-3.5 text-[#06B6D4]" />
                        {entry.location}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5">
                    <div className="lg:col-span-7 space-y-3">
                      <h4 className="text-xs font-mono-code uppercase tracking-wider text-[#60A5FA]">
                        Key Responsibilities
                      </h4>
                      <ul className="space-y-2">
                        {entry.responsibilities.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-[#A6B4C8]">
                            <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-5 space-y-4">
                      {entry.projects.length > 0 && (
                        <div>
                          <h4 className="text-xs font-mono-code uppercase tracking-wider text-[#60A5FA] mb-2">
                            Delivered Projects
                          </h4>
                          <ul className="space-y-1.5 text-sm text-[#F8FAFC]">
                            {entry.projects.map((proj) => (
                              <li key={proj}>• {proj}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {entry.achievements.length > 0 && (
                        <div>
                          <h4 className="text-xs font-mono-code uppercase tracking-wider text-[#60A5FA] mb-2">
                            Highlights
                          </h4>
                          <ul className="space-y-1.5 text-sm text-[#A6B4C8]">
                            {entry.achievements.map((ach) => (
                              <li key={ach}>• {ach}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div>
                        <h4 className="text-xs font-mono-code uppercase tracking-wider text-[#60A5FA] mb-2">
                          Technologies
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {entry.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-lg text-xs font-mono-code bg-[#080D18]/85 border border-[#60A5FA]/20 text-[#F8FAFC]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Honest, ready-to-configure timeline frame without fabricated company cards */
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="relative pl-6 sm:pl-10 before:content-[''] before:absolute before:left-2 sm:before:left-4 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#2563EB] before:via-[#06B6D4] before:to-transparent"
          >
            <span
              aria-hidden="true"
              className="absolute left-[1px] sm:left-[9px] top-6 w-3.5 h-3.5 rounded-full bg-[#2563EB] border-2 border-[#080D18] shadow-[0_0_12px_rgba(37,99,235,0.85)]"
            />
            <SpotlightCard className="p-6 sm:p-8 border-[#2563EB]/25">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#60A5FA]/15">
                <div className="flex items-start gap-3.5">
                  <div className="p-3 rounded-xl bg-[#2563EB]/15 border border-[#2563EB]/35 shrink-0">
                    <Code2 className="w-6 h-6 text-[#60A5FA]" />
                  </div>
                  <div>
                    <span className="text-xs font-mono-code uppercase tracking-wider text-[#06B6D4]">
                      C# &amp; .NET Software Engineering
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC] mt-1">
                      Verified Employment Timeline Ready
                    </h3>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#080D18]/80 border border-[#06B6D4]/30 text-xs font-mono-code text-[#60A5FA] self-start">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#06B6D4]" />
                  Verified Data Policy
                </span>
              </div>

              <div className="pt-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <p className="md:col-span-8 text-sm sm:text-base text-[#A6B4C8] leading-relaxed">
                  Lalitha is a C# and .NET developer focused on reliable application engineering,
                  programming, and database-driven software solutions. To preserve full factual
                  accuracy, company names, designations, dates, and project details are intentionally
                  kept unpublished until verified records are added in{' '}
                  <code className="px-1.5 py-0.5 rounded bg-[#080D18] text-[#60A5FA] font-mono-code text-xs">
                    src/data/experience.ts
                  </code>
                  .
                </p>

                <div className="md:col-span-4 flex flex-wrap gap-2 md:justify-end">
                  {['C#', '.NET Development', 'SQL', 'Full Stack Web'].map((badge) => (
                    <span
                      key={badge}
                      className="px-3 py-1.5 rounded-xl text-xs font-mono-code bg-[#080D18]/85 border border-[#60A5FA]/20 text-[#F8FAFC]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        )}
      </div>
    </section>
  );
};
