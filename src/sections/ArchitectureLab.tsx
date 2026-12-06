import React, { useState } from 'react';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

export const ArchitectureLab: React.FC = () => {
  const [activeBlueprintId, setActiveBlueprintId] = useState<'rag' | 'agent' | 'llm-app'>('rag');
  const activeBlueprint =
    profile.architectures.find((b) => b.id === activeBlueprintId) ?? profile.architectures[0];

  return (
    <section
      id="architecture"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#0C1020]/65 border-t border-[rgba(139,92,246,0.14)]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Interactive AI Architecture Lab"
            title="Inside the Intelligence."
            subtitle="Interactive visual blueprints explaining how RAG pipelines, autonomous AI agents, and production LLM apps process requests."
          />

          <div
            role="tablist"
            aria-label="Select AI architecture blueprint"
            className="flex flex-wrap gap-2 mb-4 lg:mb-12"
          >
            {profile.architectures.map((bp) => {
              const isSelected = bp.id === activeBlueprintId;
              return (
                <button
                  key={bp.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveBlueprintId(bp.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono-tech font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white font-semibold'
                      : 'bg-[#12152A] border border-[rgba(139,92,246,0.2)] text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {bp.label}
                </button>
              );
            })}
          </div>
        </div>

        <ArchitectureDiagram key={activeBlueprint.id} blueprint={activeBlueprint} />
      </div>
    </section>
  );
};
