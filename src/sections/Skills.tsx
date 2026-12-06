import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../components/SectionHeading';
import { SkillCard } from '../components/SkillCard';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const Skills: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="skills"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#0C1020]/65 border-t border-[rgba(139,92,246,0.14)]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="AI Technology Stack"
          title="Tools Across the Intelligence Layer"
          subtitle="Organized across programming, Generative AI providers, LLM engineering, agentic workflows, machine learning, and backend infrastructure."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {profile.techStack.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <SkillCard category={category} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
