import React, { useEffect } from 'react';
import { ArrowLeft, CheckCircle2, ExternalLink, Layers } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ProjectArchitectureDiagram } from '../../components/Projects/ProjectArchitectureDiagram';
import { GithubIcon } from '../../components/UI/Icons';
import { SpotlightCard } from '../../components/UI/SpotlightCard';
import { getProjectBySlug } from '../../data/projects';

export const ProjectDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const project = slug ? getProjectBySlug(slug) : undefined;

  const handleBackToProjects = () => {
    navigate('/');
    window.setTimeout(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) {
    return (
      <main className="relative z-10 min-h-[75vh] pt-28 pb-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <SpotlightCard className="p-8 max-w-lg text-center space-y-4">
          <p className="text-xs font-mono-code uppercase tracking-wider text-[#06B6D4]">
            Project Not Found
          </p>
          <h1 className="font-display text-2xl font-bold text-[#F8FAFC]">
            Unable to locate this project case study
          </h1>
          <p className="text-sm text-[#A6B4C8]">
            The project may still be awaiting verified configuration or the URL path is invalid.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>
        </SpotlightCard>
      </main>
    );
  }

  return (
    <main className="relative z-10 pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <button
          type="button"
          onClick={handleBackToProjects}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono-code text-[#60A5FA] hover:text-[#06B6D4] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </button>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-mono-code font-semibold bg-[#2563EB]/20 border border-[#2563EB]/40 text-[#60A5FA]">
              {project.code}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#142138] border border-[#06B6D4]/30 text-[#06B6D4]">
              {project.category}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#F8FAFC] leading-tight">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-[#A6B4C8] leading-relaxed">
            {project.kind === 'academic' ? project.description : project.technicalSolution}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <SpotlightCard className="p-6">
            <h2 className="text-xs font-mono-code uppercase tracking-wider text-[#60A5FA] mb-2.5">
              {project.kind === 'academic' ? 'Problem Statement' : 'Business Problem'}
            </h2>
            <p className="text-sm sm:text-base text-[#A6B4C8] leading-relaxed">
              {project.kind === 'academic' ? project.problemStatement : project.businessProblem}
            </p>
          </SpotlightCard>

          <SpotlightCard className="p-6">
            <h2 className="text-xs font-mono-code uppercase tracking-wider text-[#06B6D4] mb-2.5">
              {project.kind === 'academic' ? 'Solution Implemented' : 'Technical Solution'}
            </h2>
            <p className="text-sm sm:text-base text-[#A6B4C8] leading-relaxed">
              {project.kind === 'academic' ? project.solution : project.technicalSolution}
            </p>
          </SpotlightCard>
        </div>

        <ProjectArchitectureDiagram project={project} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SpotlightCard className="p-6">
            <h2 className="text-xs font-mono-code uppercase tracking-wider text-[#06B6D4] mb-4">
              Key Features
            </h2>
            <ul className="space-y-3">
              {project.keyFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm text-[#E2E8F0]">
                  <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>

          <SpotlightCard className="p-6 space-y-6">
            <div>
              <h2 className="text-xs font-mono-code uppercase tracking-wider text-[#60A5FA] mb-3">
                Technology Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono-code bg-[#080D18] border border-[#60A5FA]/20 text-[#F8FAFC]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.kind === 'academic' && project.architectureNotes.length > 0 && (
              <div>
                <h2 className="text-xs font-mono-code uppercase tracking-wider text-[#60A5FA] mb-3">
                  Architecture Overview
                </h2>
                <ul className="space-y-2">
                  {project.architectureNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2 text-sm text-[#A6B4C8]">
                      <Layers className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(project.githubUrl || project.liveDemoUrl) && (
              <div className="flex flex-wrap gap-3 pt-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border border-[#60A5FA]/30 text-[#F8FAFC] hover:border-[#06B6D4]/60"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub Repository</span>
                  </a>
                )}
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            )}
          </SpotlightCard>
        </div>
      </div>
    </main>
  );
};
