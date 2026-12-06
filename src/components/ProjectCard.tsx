import React from 'react';
import { Eye, Layers, Smartphone } from 'lucide-react';
import type { MobileAppProject } from '../data/projects';
import { AppIcon } from './AppIcon';
import { GithubIcon } from './Icons';
import { PhoneMockup } from './PhoneMockup';

interface ProjectCardProps {
  project: MobileAppProject;
  onViewDetails: (project: MobileAppProject) => void;
  onPlaceholderLinkClick: (label: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onViewDetails,
  onPlaceholderLinkClick
}) => {
  return (
    <article className="app-card app-card-hover rounded-2xl p-6 flex flex-col justify-between h-full">
      <div className="space-y-5">
        {/* Top App Identity Row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <AppIcon
              iconType={project.iconType}
              accentFrom={project.accentFrom}
              accentTo={project.accentTo}
            />
            <div className="min-w-0">
              <span className="text-[11px] font-mono-tech text-[#38BDF8]">
                {project.code} · {project.category}
              </span>
              <h3 className="font-display text-lg font-bold text-[#F8FAFC] leading-snug truncate">
                {project.title}
              </h3>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#101525] border border-[rgba(148,163,184,0.16)] text-[10px] font-mono-tech text-[#A78BFA] shrink-0">
            <Layers className="w-3 h-3" />
            <span>{project.screens.length} screens</span>
          </span>
        </div>

        {/* Smartphone Mockup Preview */}
        <div className="py-2 flex justify-center">
          <PhoneMockup
            appTitle={project.title}
            screen={project.screens[0]}
            accentFrom={project.accentFrom}
            accentTo={project.accentTo}
            size="sm"
          />
        </div>

        {/* Short Description */}
        <p className="text-sm text-[#94A3B8] leading-relaxed">{project.shortDescription}</p>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg text-[11px] font-mono-tech bg-[#101525] border border-[rgba(148,163,184,0.15)] text-[#F8FAFC]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 pt-4 border-t border-[rgba(148,163,184,0.12)] flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onViewDetails(project)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white hover:brightness-110 transition-all cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>View Details</span>
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              project.githubUrl
                ? window.open(project.githubUrl, '_blank', 'noopener,noreferrer')
                : onPlaceholderLinkClick(`GitHub repo placeholder for "${project.title}"`)
            }
            aria-label={`GitHub link for ${project.title}`}
            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs border border-[rgba(148,163,184,0.16)] bg-[#101525] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#8B5CF6]/45 transition-colors cursor-pointer"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </button>

          <button
            type="button"
            onClick={() =>
              project.playStoreUrl
                ? window.open(project.playStoreUrl, '_blank', 'noopener,noreferrer')
                : onPlaceholderLinkClick(`Play Store / App Store placeholder for "${project.title}"`)
            }
            aria-label={`Store preview link for ${project.title}`}
            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs border border-[rgba(148,163,184,0.16)] bg-[#101525] text-[#94A3B8] hover:text-[#38BDF8] hover:border-[#38BDF8]/45 transition-colors cursor-pointer"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Store</span>
          </button>
        </div>
      </div>
    </article>
  );
};
