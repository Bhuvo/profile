import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Maximize2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import type { PortfolioProject } from '../../types';
import { GithubIcon } from '../UI/Icons';
import { SpotlightCard } from '../UI/SpotlightCard';
import { ProjectArchitectureDiagram } from './ProjectArchitectureDiagram';

interface ProjectCardProps {
  project: PortfolioProject;
  index: number;
  onInspect: (project: PortfolioProject) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  onInspect
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const summary =
    project.kind === 'academic'
      ? project.description
      : project.technicalSolution;

  const problem =
    project.kind === 'academic'
      ? project.problemStatement
      : project.businessProblem;

  const featurePreview = project.keyFeatures.slice(0, 4);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <SpotlightCard className="p-6 sm:p-8 border-[#60A5FA]/20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full text-[11px] font-mono-code font-semibold tracking-wider uppercase bg-[#2563EB]/20 border border-[#2563EB]/40 text-[#60A5FA]">
                {project.code}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#080D18]/80 border border-[#06B6D4]/30 text-[#06B6D4]">
                {project.category}
              </span>
              {project.kind === 'professional' && project.companyOrClient && (
                <span className="px-3 py-1 rounded-full text-xs font-mono-code bg-[#8B5CF6]/15 border border-[#8B5CF6]/35 text-[#C4B5FD]">
                  {project.companyOrClient}
                </span>
              )}
            </div>

            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC] leading-snug">
                {project.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#A6B4C8] leading-relaxed">
                {summary}
              </p>
            </div>

            {/* Problem & Solution Snapshot */}
            <div className="rounded-xl bg-[#080D18]/70 border border-[#60A5FA]/15 p-4 space-y-2">
              <p className="text-[11px] font-mono-code uppercase tracking-wider text-[#60A5FA]">
                Problem &amp; Engineering Context
              </p>
              <p className="text-xs sm:text-sm text-[#A6B4C8] leading-relaxed">{problem}</p>
            </div>

            {/* Key Features */}
            <div>
              <p className="text-xs font-mono-code uppercase tracking-wider text-[#06B6D4] mb-2.5">
                Key Features ({project.keyFeatures.length})
              </p>
              <ul className="space-y-2">
                {featurePreview.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E2E8F0]">
                    <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              {project.keyFeatures.length > featurePreview.length && (
                <p className="mt-2 text-xs font-mono-code text-[#60A5FA]">
                  + {project.keyFeatures.length - featurePreview.length} more documented capabilities in case study
                </p>
              )}
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 pt-1">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono-code bg-[#080D18]/85 border border-[#60A5FA]/20 text-[#F8FAFC]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onInspect(project)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-[0_8px_22px_rgba(37,99,235,0.35)] hover:brightness-110 transition-all cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Inspect Case Study</span>
              </button>

              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-[#60A5FA]/25 bg-[#080D18]/80 hover:border-[#06B6D4]/60 text-[#F8FAFC] transition-colors"
              >
                <span>Full Page View</span>
                <ArrowUpRight className="w-4 h-4 text-[#06B6D4]" />
              </Link>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-medium border border-[#60A5FA]/20 text-[#A6B4C8] hover:text-[#F8FAFC] hover:border-[#60A5FA]/50 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>Repository</span>
                </a>
              )}

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-medium border border-[#06B6D4]/25 text-[#06B6D4] hover:bg-[#06B6D4]/10 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Visual / Architecture Column */}
          <div className="lg:col-span-5 space-y-4">
            {project.screenshots.length > 0 && (
              <div className="rounded-2xl overflow-hidden border border-[#60A5FA]/20 bg-[#080D18]">
                <img
                  src={project.screenshots[0]}
                  alt={`${project.title} preview`}
                  className="w-full h-48 object-cover"
                />
              </div>
            )}

            <ProjectArchitectureDiagram project={project} compact />
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
};
