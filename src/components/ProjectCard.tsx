import React from 'react';
import { ArrowRight, ExternalLink, Eye } from 'lucide-react';
import type { ProjectItem } from '../data/profile';
import { GithubIcon } from './Icons';

interface ProjectCardProps {
  project: ProjectItem;
  onViewDetails: (project: ProjectItem) => void;
  onPlaceholderLinkClick: (label: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onViewDetails,
  onPlaceholderLinkClick
}) => {
  return (
    <article className="surface-card surface-card-hover rounded-2xl p-6 flex flex-col justify-between h-full">
      <div className="space-y-4">
        {/* Custom Architectural Visual Preview (replaces generic stock photos) */}
        <div className="rounded-xl border border-[rgba(148,163,184,0.14)] bg-[#080B12]/90 p-4">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono-tech font-semibold bg-[#22D3EE]/12 border border-[#22D3EE]/30 text-[#22D3EE]">
              {project.code} · SHOWCASE
            </span>
            <span className="text-[11px] font-mono-tech text-[#94A3B8]">
              {project.categories.join(' · ')}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono-tech">
            {project.visualFlow.map((step, idx) => (
              <React.Fragment key={step}>
                <span className="px-2 py-1 rounded-md bg-[#111827] border border-[rgba(148,163,184,0.15)] text-[#F8FAFC]">
                  {step}
                </span>
                {idx < project.visualFlow.length - 1 && (
                  <ArrowRight className="w-3 h-3 text-[#22D3EE] shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Title & Description */}
        <div>
          <h3 className="text-xl font-bold text-[#F8FAFC] leading-snug">{project.title}</h3>
          <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">
            {project.shortDescription}
          </p>
        </div>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg text-[11px] font-mono-tech bg-[#0D1320] border border-[rgba(148,163,184,0.15)] text-[#F8FAFC]"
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
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#22D3EE] to-[#3B82F6] text-[#080B12] hover:brightness-110 transition-all cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>View Details</span>
        </button>

        <div className="flex items-center gap-2">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border border-[rgba(148,163,184,0.16)] bg-[#0D1320] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() =>
                onPlaceholderLinkClick(`GitHub repository placeholder for "${project.title}"`)
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border border-[rgba(148,163,184,0.16)] bg-[#0D1320] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#22D3EE]/35 transition-colors cursor-pointer"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </button>
          )}

          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border border-[rgba(148,163,184,0.16)] bg-[#0D1320] text-[#22D3EE] hover:border-[#22D3EE]/45 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live Demo</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() =>
                onPlaceholderLinkClick(`Live demo URL placeholder for "${project.title}"`)
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border border-[rgba(148,163,184,0.16)] bg-[#0D1320] text-[#94A3B8] hover:text-[#22D3EE] hover:border-[#22D3EE]/35 transition-colors cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live Demo</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
