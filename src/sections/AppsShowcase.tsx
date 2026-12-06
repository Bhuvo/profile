import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';
import type { AppFilterCategory, MobileAppProject } from '../data/projects';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const FILTER_CATEGORIES: AppFilterCategory[] = [
  'All Apps',
  'Food & Delivery',
  'Healthcare',
  'Social',
  'Fintech',
  'Productivity'
];

interface AppsShowcaseProps {
  onPlaceholderLinkClick: (label: string) => void;
}

export const AppsShowcase: React.FC<AppsShowcaseProps> = ({ onPlaceholderLinkClick }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<AppFilterCategory>('All Apps');
  const [selectedProject, setSelectedProject] = useState<MobileAppProject | null>(null);

  const filteredApps = useMemo(() => {
    if (selectedCategory === 'All Apps') return profile.projects;
    return profile.projects.filter((app) => app.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="apps"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-t border-[rgba(148,163,184,0.12)]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Featured Mobile Applications"
            title="Interactive App Showcase"
            subtitle="Six fictional Flutter showcase applications with realistic smartphone mockups and multi-screen interactive previews."
          />

          {/* Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter mobile applications by category"
            className="flex flex-wrap gap-2 mb-4 lg:mb-12"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono-tech font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white font-semibold'
                      : 'bg-[#141B2D] border border-[rgba(148,163,184,0.15)] text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {category}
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
            {filteredApps.map((app) => (
              <motion.div
                key={app.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard
                  project={app}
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
