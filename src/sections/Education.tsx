import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const Education: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="education"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-t border-[rgba(139,92,246,0.14)]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Education & Certifications"
          title="Academic & Credential Slots"
          subtitle="Editable placeholder entries ready for verified university degrees and AI certifications in src/data/profile.ts."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Education */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#C4B5FD] mb-2">
              <GraduationCap className="w-4 h-4" />
              <span>Education</span>
            </div>

            {profile.education.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="ai-glass ai-card-hover rounded-2xl p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono-tech bg-[#070710] border border-[rgba(139,92,246,0.22)] text-[#06B6D4]">
                    Editable Placeholder
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#94A3B8]">
                    <Calendar className="w-3.5 h-3.5 text-[#C4B5FD]" />
                    {edu.graduationYear}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#F8FAFC]">{edu.degree}</h3>
                <p className="text-sm text-[#06B6D4] mt-1">{edu.institution}</p>
                <p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">{edu.focus}</p>
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#06B6D4] mb-2">
              <Award className="w-4 h-4" />
              <span>Certifications</span>
            </div>

            {profile.certifications.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="ai-glass ai-card-hover rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <span className="text-[11px] font-mono-tech text-[#06B6D4]">
                    {cert.track}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#F8FAFC] mt-0.5">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-[#94A3B8] mt-1">{cert.issuerPlaceholder}</p>
                </div>

                <span className="px-3 py-1.5 rounded-lg text-[11px] font-mono-tech bg-[#070710] border border-[rgba(139,92,246,0.2)] text-[#94A3B8] shrink-0 self-start sm:self-center">
                  {cert.statusLabel}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
