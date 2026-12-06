import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Smartphone, X } from 'lucide-react';
import type { MobileAppProject } from '../data/projects';
import { AppIcon } from './AppIcon';
import { GithubIcon } from './Icons';
import { PhoneMockup } from './PhoneMockup';

interface ProjectModalProps {
  project: MobileAppProject | null;
  onClose: () => void;
  onPlaceholderLinkClick: (label: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onPlaceholderLinkClick
}) => {
  const [screenSelection, setScreenSelection] = useState<{
    projectId: string;
    index: number;
  }>({ projectId: '', index: 0 });

  const activeScreenIndex =
    project && screenSelection.projectId === project.id ? screenSelection.index : 0;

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

  const currentScreen = project ? project.screens[activeScreenIndex] ?? project.screens[0] : null;

  return (
    <AnimatePresence>
      {project && currentScreen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#04050B]/85 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="flutter-project-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[rgba(148,163,184,0.2)] bg-[#101525] p-6 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[rgba(148,163,184,0.15)]">
              <div className="flex items-center gap-3.5">
                <AppIcon
                  iconType={project.iconType}
                  accentFrom={project.accentFrom}
                  accentTo={project.accentTo}
                  size="lg"
                />
                <div>
                  <span className="text-xs font-mono-tech text-[#38BDF8]">
                    {project.code} · {project.category} · Showcase Demo
                  </span>
                  <h3
                    id="flutter-project-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC]"
                  >
                    {project.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close app preview"
                className="p-2 rounded-xl border border-[rgba(148,163,184,0.18)] bg-[#141B2D] text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Grid */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Larger Interactive Smartphone Preview + Screen Switcher */}
              <div className="lg:col-span-5 flex flex-col items-center space-y-4">
                <PhoneMockup
                  appTitle={project.title}
                  screen={currentScreen}
                  accentFrom={project.accentFrom}
                  accentTo={project.accentTo}
                  size="lg"
                />

                {/* Screen Selector Pills */}
                <div
                  role="tablist"
                  aria-label="Application screen previews"
                  className="flex flex-wrap justify-center gap-2"
                >
                  {project.screens.map((scr, idx) => (
                    <button
                      key={scr.id}
                      type="button"
                      role="tab"
                      aria-selected={activeScreenIndex === idx}
                      onClick={() =>
                        setScreenSelection({ projectId: project.id, index: idx })
                      }
                      className={`px-3 py-1.5 rounded-xl text-xs font-mono-tech transition-all cursor-pointer ${
                        activeScreenIndex === idx
                          ? 'bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white font-semibold'
                          : 'bg-[#141B2D] border border-[rgba(148,163,184,0.16)] text-[#94A3B8] hover:text-[#F8FAFC]'
                      }`}
                    >
                      {scr.screenName}
                    </button>
                  ))}
                </div>
              </div>

              {/* Right: Overview, Features, Stack & Store Placeholders */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h4 className="text-xs font-mono-tech uppercase tracking-wider text-[#A78BFA] mb-2">
                    Application Overview
                  </h4>
                  <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                    {project.overview}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono-tech uppercase tracking-wider text-[#38BDF8] mb-3">
                    Key Mobile Features
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-sm text-[#F8FAFC] p-2.5 rounded-xl bg-[#141B2D]/70 border border-[rgba(148,163,184,0.12)]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                        <span>{feat}</span>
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
                        className="px-3 py-1 rounded-lg text-xs font-mono-tech bg-[#080A12] border border-[rgba(148,163,184,0.18)] text-[#F8FAFC]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Configurable Links */}
                <div className="pt-4 border-t border-[rgba(148,163,184,0.15)] flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      project.githubUrl
                        ? window.open(project.githubUrl, '_blank', 'noopener,noreferrer')
                        : onPlaceholderLinkClick(`GitHub repository placeholder for "${project.title}"`)
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-[rgba(148,163,184,0.2)] bg-[#141B2D] text-[#F8FAFC] hover:border-[#8B5CF6]/50 cursor-pointer"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub Placeholder</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      project.playStoreUrl
                        ? window.open(project.playStoreUrl, '_blank', 'noopener,noreferrer')
                        : onPlaceholderLinkClick(`Google Play Store placeholder for "${project.title}"`)
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8] cursor-pointer"
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>Play Store Placeholder</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      project.appStoreUrl
                        ? window.open(project.appStoreUrl, '_blank', 'noopener,noreferrer')
                        : onPlaceholderLinkClick(`Apple App Store placeholder for "${project.title}"`)
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#A78BFA] cursor-pointer"
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>App Store Placeholder</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
