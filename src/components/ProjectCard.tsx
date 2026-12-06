import React from 'react';
import { ArrowRight, CheckCircle2, ExternalLink, Eye } from 'lucide-react';
import type { AIProjectItem } from '../data/projects';
import { GithubIcon } from './Icons';

interface ProjectCardProps {
  project: AIProjectItem;
  onViewDetails: (project: AIProjectItem) => void;
  onPlaceholderLinkClick: (label: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onViewDetails,
  onPlaceholderLinkClick
}) => {
  return (
    <article className="ai-glass ai-card-hover rounded-2xl p-6 flex flex-col justify-between h-full">
      <div className="space-y-4">
        {/* AI Architecture Mini-Diagram */}
        <div className="rounded-xl bg-[#070710]/90 border border-[rgba(139,92,246,0.2)] p-4">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono-tech font-semibold bg-[#8B5CF6]/18 border border-[#8B5CF6]/35 text-[#C4B5FD]">
              {project.code} · SHOWCASE
            </span>
            <span className="text-[11px] font-mono-tech text-[#06B6D4]">
              {project.category}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono-tech">
            {project.architectureNodes.map((node, idx) => (
              <React.Fragment key={node}>
                <span className="px-2 py-1 rounded-md bg-[#12152A] border border-[rgba(139,92,246,0.22)] text-[#F8FAFC]">
                  {node}
                </span>
                {idx < project.architectureNodes.length - 1 && (
                  <ArrowRight className="w-3 h-3 text-[#06B6D4] shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Title & Description */}
        <div>
          <h3 className="font-display text-xl font-bold text-[#F8FAFC] leading-snug">
            {project.title}
          </h3>
          <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">{project.description}</p>
        </div>

        {/* Key Features Preview */}
        <ul className="space-y-1.5">
          {project.features.slice(0, 3).map((feat) => (
            <li key={feat} className="flex items-center gap-2 text-xs text-[#E2E8F0]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#06B6D4] shrink-0" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg text-[11px] font-mono-tech bg-[#0C1020] border border-[rgba(139,92,246,0.2)] text-[#F8FAFC]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 pt-4 border-t border-[rgba(139,92,246,0.15)] flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onViewDetails(project)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white hover:brightness-110 transition-all cursor-pointer"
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
                : onPlaceholderLinkClick(`GitHub placeholder for "${project.title}"`)
            }
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs border border-[rgba(139,92,246,0.22)] bg-[#0C1020] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </button>

          <button
            type="button"
            onClick={() =>
              project.liveDemoUrl
                ? window.open(project.liveDemoUrl, '_blank', 'noopener,noreferrer')
                : onPlaceholderLinkClick(`Live Demo placeholder for "${project.title}"`)
            }
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs border border-[rgba(139,92,246,0.22)] bg-[#0C1020] text-[#94A3B8] hover:text-[#06B6D4] transition-colors cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Demo</span>
          </button>
        </div>
      </div>
    </article>
  );
};
