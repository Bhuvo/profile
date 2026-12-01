import React from 'react';
import { motion } from 'framer-motion';
import { Award, Building2, Calendar, CheckCircle2, Compass, Cpu, MapPin, Presentation } from 'lucide-react';
import { seminarEntries, trainingEntries } from '../../data/training';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SectionHeading } from '../UI/SectionHeading';
import { SpotlightCard } from '../UI/SpotlightCard';

export const Training: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const getTrainingIcon = (type: string) => {
    if (type === 'Certification Course') return <Award className="w-5 h-5 text-[#06B6D4]" />;
    if (type === 'Industrial Visit') return <Building2 className="w-5 h-5 text-[#60A5FA]" />;
    return <Cpu className="w-5 h-5 text-[#8B5CF6]" />;
  };

  return (
    <section id="training" className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Part 1: Professional Training & Industrial Exposure */}
        <div>
          <SectionHeading
            eyebrow="Technical Exposure"
            title="TECHNICAL TRAINING &"
            highlight="INDUSTRY EXPOSURE"
            subtitle="Structured coursework, official Red Hat certifications, in-plant training, and industrial exposure."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {trainingEntries.map((entry, idx) => (
              <motion.div
                key={entry.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <SpotlightCard className="p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="p-2.5 rounded-xl bg-[#080D18]/85 border border-[#60A5FA]/20">
                        {getTrainingIcon(entry.type)}
                      </div>
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono-code bg-[#2563EB]/15 border border-[#2563EB]/35 text-[#60A5FA]">
                        {entry.type}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#F8FAFC]">
                        {entry.title}
                      </h3>
                      {entry.courseCode && (
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-mono-code font-semibold bg-[#06B6D4]/15 border border-[#06B6D4]/35 text-[#06B6D4]">
                          {entry.courseCode}
                        </span>
                      )}
                    </div>

                    <p className="mt-2.5 text-sm text-[#A6B4C8] leading-relaxed">
                      {entry.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#60A5FA]/15 flex flex-wrap items-center justify-between gap-2 text-xs font-mono-code text-[#A6B4C8]">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#60A5FA]" />
                        {entry.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#06B6D4]" />
                        {entry.organizationOrLocation}
                      </span>
                    </div>

                    {entry.status && (
                      <span className="inline-flex items-center gap-1 text-emerald-300">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {entry.status}
                      </span>
                    )}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part 2: Seminars & Workshops */}
        <div>
          <SectionHeading
            eyebrow="Seminars & Workshops"
            title="LEARNING BEYOND"
            highlight="THE CLASSROOM"
            subtitle="Workshops, self-enrichment modules, and technical conference participation."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {seminarEntries.map((seminar, idx) => (
              <motion.div
                key={seminar.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <SpotlightCard className="p-6 h-full">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="p-2 rounded-xl bg-[#080D18]/85 border border-[#60A5FA]/20">
                      {idx === 0 ? (
                        <Compass className="w-4 h-4 text-[#06B6D4]" />
                      ) : (
                        <Presentation className="w-4 h-4 text-[#60A5FA]" />
                      )}
                    </div>
                    <span className="text-[11px] font-mono-code text-[#06B6D4]">
                      {seminar.category}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                    {seminar.title}
                  </h3>
                  <p className="text-xs font-mono-code text-[#60A5FA] mt-1">
                    {seminar.organizerOrVenue}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {seminar.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-[#A6B4C8]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#06B6D4] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
