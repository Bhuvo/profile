import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ExternalLink, Layers, X } from 'lucide-react';
import type { ProjectItem } from '../data/profile';
import { GithubIcon } from './Icons';

interface ProjectModalProps {
  project: ProjectItem | null;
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#04060B]/80 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-project-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[rgba(148,163,184,0.2)] bg-[#0D1320] p-6 sm:p-8 shadow-[0_30px_80px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[rgba(148,163,184,0.15)]">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech bg-[#22D3EE]/12 border border-[#22D3EE]/30 text-[#22D3EE]">
                    {project.code} · Fictional Showcase Demo
                  </span>
                  <span className="text-xs font-mono-tech text-[#94A3B8]">
                    {project.categories.join(' · ')}
                  </span>
                </div>
                <h3
                  id="demo-project-modal-title"
                  className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="p-2 rounded-xl border border-[rgba(148,163,184,0.18)] bg-[#111827] text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="mt-6 space-y-6">
              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                {project.overview}
              </p>

              {/* Architecture Flow */}
              <div className="rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#080B12] p-4">
                <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#22D3EE] mb-3">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Conceptual Pipeline</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech">
                  {project.visualFlow.map((step, idx) => (
                    <React.Fragment key={step}>
                      <span className="px-3 py-1.5 rounded-lg bg-[#111827] border border-[rgba(148,163,184,0.15)] text-[#F8FAFC]">
                        {step}
                      </span>
                      {idx < project.visualFlow.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-[#22D3EE]" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#111827]/70 p-4">
                  <h4 className="text-xs font-mono-tech uppercase tracking-wider text-[#3B82F6] mb-2">
                    Problem Statement
                  </h4>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {project.problemStatement}
                  </p>
                </div>
                <div className="rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#111827]/70 p-4">
                  <h4 className="text-xs font-mono-tech uppercase tracking-wider text-[#22D3EE] mb-2">
                    Solution Architecture
                  </h4>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {project.solutionArchitecture}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono-tech uppercase tracking-wider text-[#22D3EE] mb-3">
                  Key Capabilities
                </h4>
                <ul className="space-y-2">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#F8FAFC]">
                      <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-mono-tech uppercase tracking-wider text-[#94A3B8] mb-2.5">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg text-xs font-mono-tech bg-[#111827] border border-[rgba(148,163,184,0.16)] text-[#F8FAFC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-7 pt-5 border-t border-[rgba(148,163,184,0.15)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-[rgba(148,163,184,0.2)] bg-[#111827] text-[#F8FAFC]"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View GitHub</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onPlaceholderLinkClick(`GitHub repository placeholder for "${project.title}"`)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-[rgba(148,163,184,0.2)] bg-[#111827] text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub Placeholder</span>
                  </button>
                )}

                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#22D3EE] to-[#3B82F6] text-[#080B12]"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Live Demo</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onPlaceholderLinkClick(`Live demo URL placeholder for "${project.title}"`)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE] cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo Placeholder</span>
                  </button>
                )}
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
