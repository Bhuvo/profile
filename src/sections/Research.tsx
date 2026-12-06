import React from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, Microscope } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const Research: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="research"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-t border-[rgba(139,92,246,0.14)]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <SectionHeading
            eyebrow="Research & Experimentation"
            title={profile.research.heading}
            subtitle={profile.research.subtitle}
          />

          <div className="mb-4 lg:mb-12 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0C1020] border border-[rgba(139,92,246,0.25)] text-xs font-mono-tech text-[#C4B5FD]">
            <Microscope className="w-4 h-4 text-[#06B6D4] shrink-0" />
            <span>{profile.research.disclaimer}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {profile.research.topics.map((topic, idx) => (
            <motion.article
              key={topic.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="ai-glass ai-card-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#8B5CF6]/18 border border-[#8B5CF6]/35 text-[11px] font-mono-tech text-[#C4B5FD]">
                    <FlaskConical className="w-3.5 h-3.5 text-[#06B6D4]" />
                    <span>{topic.code} · Exploratory</span>
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#F8FAFC]">{topic.title}</h3>

                <div className="space-y-3 text-sm">
                  <div className="rounded-xl bg-[#070710]/80 border border-[rgba(139,92,246,0.16)] p-3.5">
                    <p className="text-[11px] font-mono-tech uppercase tracking-wider text-[#06B6D4] mb-1">
                      Research Question
                    </p>
                    <p className="text-[#F8FAFC] leading-relaxed">{topic.researchQuestion}</p>
                  </div>

                  <div>
                    <p className="text-[11px] font-mono-tech uppercase tracking-wider text-[#C4B5FD] mb-1">
                      Technical Approach
                    </p>
                    <p className="text-[#94A3B8] leading-relaxed">{topic.technicalApproach}</p>
                  </div>

                  <div>
                    <p className="text-[11px] font-mono-tech uppercase tracking-wider text-[#3B82F6] mb-1">
                      Evaluation Methodology
                    </p>
                    <p className="text-[#94A3B8] leading-relaxed">{topic.evaluationMethodology}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[rgba(139,92,246,0.15)] flex flex-wrap gap-2">
                {topic.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono-tech bg-[#0C1020] border border-[rgba(139,92,246,0.2)] text-[#F8FAFC]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
