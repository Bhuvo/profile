import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Layers, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { PortfolioProject } from '../../types';
import { GithubIcon } from '../UI/Icons';
import { ProjectArchitectureDiagram } from './ProjectArchitectureDiagram';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#04070F]/80 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#101A2B] border border-[#60A5FA]/30 shadow-[0_30px_80px_rgba(2,6,23,0.9)] p-6 sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#60A5FA]/15">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono-code font-semibold bg-[#2563EB]/20 border border-[#2563EB]/40 text-[#60A5FA]">
                    {project.code}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#080D18] border border-[#06B6D4]/30 text-[#06B6D4]">
                    {project.category}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC]"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-[#080D18]/80 border border-[#60A5FA]/20 text-[#A6B4C8] hover:text-[#F8FAFC] hover:border-[#06B6D4]/60 transition-colors cursor-pointer"
                aria-label="Close project details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="mt-6 space-y-6">
              {project.screenshots.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.screenshots.map((src, idx) => (
                    <img
                      key={src}
                      src={src}
                      alt={`${project.title} screenshot ${idx + 1}`}
                      className="w-full h-48 object-cover rounded-2xl border border-[#60A5FA]/20"
                    />
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#080D18]/75 border border-[#60A5FA]/15">
                  <h4 className="text-xs font-mono-code uppercase tracking-wider text-[#60A5FA] mb-2">
                    {project.kind === 'academic' ? 'Problem Statement' : 'Business Problem'}
                  </h4>
                  <p className="text-sm text-[#A6B4C8] leading-relaxed">
                    {project.kind === 'academic'
                      ? project.problemStatement
                      : project.businessProblem}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#080D18]/75 border border-[#60A5FA]/15">
                  <h4 className="text-xs font-mono-code uppercase tracking-wider text-[#06B6D4] mb-2">
                    {project.kind === 'academic' ? 'Solution Architecture' : 'Technical Solution'}
                  </h4>
                  <p className="text-sm text-[#A6B4C8] leading-relaxed">
                    {project.kind === 'academic'
                      ? project.solution
                      : project.technicalSolution}
                  </p>
                </div>
              </div>

              <ProjectArchitectureDiagram project={project} />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xs font-mono-code uppercase tracking-wider text-[#06B6D4] mb-3">
                    Documented Key Features
                  </h4>
                  <ul className="space-y-2.5">
                    {project.keyFeatures.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-[#E2E8F0]">
                        <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-5">
                  {project.kind === 'academic' ? (
                    <div>
                      <h4 className="text-xs font-mono-code uppercase tracking-wider text-[#60A5FA] mb-3">
                        System Notes
                      </h4>
                      <ul className="space-y-2">
                        {project.architectureNotes.map((note) => (
                          <li key={note} className="flex items-start gap-2.5 text-sm text-[#A6B4C8]">
                            <Layers className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    project.responsibilities.length > 0 && (
                      <div>
                        <h4 className="text-xs font-mono-code uppercase tracking-wider text-[#60A5FA] mb-3">
                          Responsibilities
                        </h4>
                        <ul className="space-y-2">
                          {project.responsibilities.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm text-[#A6B4C8]">
                              <Layers className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )
                  )}

                  <div>
                    <h4 className="text-xs font-mono-code uppercase tracking-wider text-[#60A5FA] mb-2.5">
                      Technology Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg text-xs font-mono-code bg-[#080D18] border border-[#60A5FA]/20 text-[#F8FAFC]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-8 pt-5 border-t border-[#60A5FA]/15 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/projects/${project.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white"
                >
                  <span>Open Dedicated Route</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium border border-[#60A5FA]/25 text-[#F8FAFC] hover:border-[#06B6D4]/60"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                )}
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium border border-[#06B6D4]/30 text-[#06B6D4]"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-medium text-[#A6B4C8] hover:text-[#F8FAFC] cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
