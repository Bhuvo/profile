import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';
import type { AIProjectCategory, AIProjectItem } from '../data/projects';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const FILTER_TABS: AIProjectCategory[] = ['All', 'RAG', 'Agents', 'LLMs', 'Fine-Tuning'];

interface ProjectsProps {
  onPlaceholderLinkClick: (label: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onPlaceholderLinkClick }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeFilter, setActiveFilter] = useState<AIProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<AIProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return profile.projects;
    return profile.projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-t border-[rgba(139,92,246,0.14)]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Featured AI Projects"
            title="Illustrative AI Systems Showcase"
            subtitle="Six demonstration AI projects spanning RAG assistants, autonomous agents, code review, semantic matching, and domain LLM workflows."
          />

          <div
            role="tablist"
            aria-label="Filter AI projects by focus"
            className="flex flex-wrap gap-2 mb-4 lg:mb-12"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono-tech font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white font-semibold'
                      : 'bg-[#12152A] border border-[rgba(139,92,246,0.2)] text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout={!prefersReducedMotion}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard
                  project={project}
                  onViewDetails={setSelectedProject}
                  onPlaceholderLinkClick={onPlaceholderLinkClick}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPlaceholderLinkClick={onPlaceholderLinkClick}
      />
    </section>
  );
};
