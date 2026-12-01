import React from 'react';
import { ArrowRight, CheckCircle2, Database, Layers, Mail, Plane, Send } from 'lucide-react';
import type { PortfolioProject } from '../../types';

interface ProjectArchitectureDiagramProps {
  project: PortfolioProject;
  compact?: boolean;
}

export const ProjectArchitectureDiagram: React.FC<ProjectArchitectureDiagramProps> = ({
  project,
  compact = false
}) => {
  if (project.kind === 'academic') {
    const isAirline = project.id === 'project-airline-reservation';
    return (
      <div className="rounded-2xl bg-[#080D18]/80 border border-[#60A5FA]/15 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-[#06B6D4]">
            {isAirline ? (
              <Plane className="w-3.5 h-3.5" />
            ) : (
              <Send className="w-3.5 h-3.5" />
            )}
            <span>
              {isAirline ? 'Reservation & Database Flow' : 'Message & Feedback Workflow'}
            </span>
          </div>
          <span className="text-[10px] font-mono-code text-[#A6B4C8]">
            {project.workflowSteps.length} Stages
          </span>
        </div>

        <div
          className={`grid gap-2.5 ${
            compact
              ? 'grid-cols-1 sm:grid-cols-2'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {project.workflowSteps.map((step, index) => (
            <div
              key={step.id}
              className="relative flex items-start gap-2.5 p-3 rounded-xl bg-[#101A2B]/85 border border-[#60A5FA]/15"
            >
              <span className="w-6 h-6 rounded-lg bg-[#2563EB]/20 border border-[#2563EB]/40 text-[#60A5FA] font-mono-code text-[11px] font-semibold flex items-center justify-center shrink-0">
                {index + 1}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#F8FAFC] flex items-center gap-1.5">
                  <span className="truncate">{step.label}</span>
                  {index < project.workflowSteps.length - 1 && (
                    <ArrowRight className="w-3 h-3 text-[#06B6D4] shrink-0 hidden sm:inline" />
                  )}
                </p>
                <p className="text-[11px] text-[#A6B4C8] mt-0.5 leading-snug">{step.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {!compact && (
          <div className="mt-4 pt-3 border-t border-[#60A5FA]/10 flex flex-wrap items-center gap-4 text-[11px] font-mono-code text-[#A6B4C8]">
            <span className="inline-flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-[#60A5FA]" />
              {isAirline ? 'MySQL Relational Storage' : 'MongoDB Document Store'}
            </span>
            {!isAirline && (
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#06B6D4]" />
                Feedback Email Notification
              </span>
            )}
          </div>
        )}
      </div>
    );
  }

  // Professional C# / .NET project architecture notes
  if (project.architecture.length === 0) return null;

  return (
    <div className="rounded-2xl bg-[#080D18]/80 border border-[#60A5FA]/15 p-4 sm:p-5">
      <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-[#06B6D4] mb-3.5">
        <Layers className="w-3.5 h-3.5" />
        <span>System Architecture</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {project.architecture.map((layer) => (
          <div
            key={layer}
            className="flex items-start gap-2.5 p-3 rounded-xl bg-[#101A2B]/85 border border-[#60A5FA]/15"
          >
            <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
            <span className="text-xs text-[#E2E8F0] leading-relaxed">{layer}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
