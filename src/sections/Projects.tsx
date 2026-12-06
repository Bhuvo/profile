import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { SectionHeading } from '../components/SectionHeading';
import { profile, type ProjectCategory, type ProjectItem } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const FILTER_TABS: Array<'All' | ProjectCategory> = [
  'All',
  'Python',
  'GenAI',
  'Backend',
  'Automation'
];

interface ProjectsProps {
  onPlaceholderLinkClick: (label: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onPlaceholderLinkClick }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return profile.projects;
    return profile.projects.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-t border-[rgba(148,163,184,0.12)]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected Showcase Builds"
            subtitle="Six illustrative Python, GenAI, Backend, and Automation showcase projects built for DevFolio Studio Demo 01."
          />

          {/* Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap gap-2 mb-4 md:mb-12"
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
                      ? 'bg-gradient-to-r from-[#22D3EE] to-[#3B82F6] text-[#080B12] font-semibold'
                      : 'bg-[#111827] border border-[rgba(148,163,184,0.15)] text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <ProjectCard
                project={project}
                onViewDetails={setSelectedProject}
                onPlaceholderLinkClick={onPlaceholderLinkClick}
              />
            </motion.div>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPlaceholderLinkClick={onPlaceholderLinkClick}
      />
    </section>
  );
};
