import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ExternalLink, Layers, X } from 'lucide-react';
import type { AIProjectItem } from '../data/projects';
import { GithubIcon } from './Icons';

interface ProjectModalProps {
  project: AIProjectItem | null;
  onClose: () => void;
  onPlaceholderLinkClick: (label: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onPlaceholderLinkClick
}) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#04040A]/85 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ai-project-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl border border-[rgba(139,92,246,0.3)] bg-[#0C1020] p-6 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.9)]"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[rgba(139,92,246,0.18)]">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech bg-[#8B5CF6]/18 border border-[#8B5CF6]/35 text-[#C4B5FD]">
                    {project.code} · Illustrative Showcase
                  </span>
                  <span className="text-xs font-mono-tech text-[#06B6D4]">
                    {project.category}
                  </span>
                </div>
                <h3
                  id="ai-project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC]"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close AI project modal"
                className="p-2 rounded-xl border border-[rgba(139,92,246,0.22)] bg-[#12152A] text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                {project.overview}
              </p>

              {/* Architecture Flow */}
              <div className="rounded-2xl bg-[#070710] border border-[rgba(139,92,246,0.22)] p-4">
                <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#06B6D4] mb-3">
                  <Layers className="w-3.5 h-3.5" />
                  <span>System Architecture</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech">
                  {project.architectureNodes.map((node, idx) => (
                    <React.Fragment key={node}>
                      <span className="px-3 py-1.5 rounded-lg bg-[#12152A] border border-[rgba(139,92,246,0.22)] text-[#F8FAFC]">
                        {node}
                      </span>
                      {idx < project.architectureNodes.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-[#06B6D4]" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div>
                <h4 className="text-xs font-mono-tech uppercase tracking-wider text-[#06B6D4] mb-3">
                  Documented Showcase Features
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-sm text-[#F8FAFC] p-2.5 rounded-xl bg-[#12152A]/75 border border-[rgba(139,92,246,0.16)]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-xs font-mono-tech uppercase tracking-wider text-[#C4B5FD] mb-2.5">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg text-xs font-mono-tech bg-[#070710] border border-[rgba(139,92,246,0.22)] text-[#F8FAFC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-[rgba(139,92,246,0.18)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    project.githubUrl
                      ? window.open(project.githubUrl, '_blank', 'noopener,noreferrer')
                      : onPlaceholderLinkClick(`GitHub placeholder for "${project.title}"`)
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border border-[rgba(139,92,246,0.25)] bg-[#12152A] text-[#F8FAFC] cursor-pointer"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub Placeholder</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    project.liveDemoUrl
                      ? window.open(project.liveDemoUrl, '_blank', 'noopener,noreferrer')
                      : onPlaceholderLinkClick(`Live Demo placeholder for "${project.title}"`)
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Demo Placeholder</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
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
