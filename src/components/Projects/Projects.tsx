import React, { useMemo, useState } from 'react';
import { Code2 } from 'lucide-react';
import { academicProjects, getConfirmedProfessionalProjects } from '../../data/projects';
import type { PortfolioProject } from '../../types';
import { SectionHeading } from '../UI/SectionHeading';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const professionalEntries = useMemo(() => getConfirmedProfessionalProjects(), []);

  return (
    <section
      id="projects"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#101A2B]/40 border-y border-[#60A5FA]/10"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Featured Work"
          title="SELECTED WORK &"
          highlight="ENGINEERING PROJECTS"
          subtitle="From academic concepts to practical software solutions."
        />

        {/* Confirmed Professional C# / .NET Projects (shown prominently once configured) */}
        {professionalEntries.length > 0 && (
          <div className="mb-14 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-[#06B6D4]">
              <Code2 className="w-4 h-4" />
              <span>Professional C# / .NET Case Studies</span>
            </div>
            <div className="space-y-8">
              {professionalEntries.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onInspect={setSelectedProject}
                />
              ))}
            </div>
          </div>
        )}

        {/* Documented Academic & Application Projects */}
        <div className="space-y-8">
          {academicProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index + professionalEntries.length}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
