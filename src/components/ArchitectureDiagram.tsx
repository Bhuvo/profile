import React, { useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import type { ArchitectureBlueprint } from '../data/architectures';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ArchitectureNode } from './ArchitectureNode';

interface ArchitectureDiagramProps {
  blueprint: ArchitectureBlueprint;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ blueprint }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selectedNodeId, setSelectedNodeId] = useState<string>(blueprint.nodes[0]?.id ?? '');

  const activeNode =
    blueprint.nodes.find((n) => n.id === selectedNodeId) ?? blueprint.nodes[0];

  return (
    <div className="ai-glass rounded-3xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-[rgba(139,92,246,0.18)]">
        <div>
          <span className="text-xs font-mono-tech text-[#06B6D4]">{blueprint.label}</span>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC] mt-1">
            {blueprint.title}
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-[#94A3B8] max-w-xl leading-relaxed">
          {blueprint.summary}
        </p>
      </div>

      {/* Connected Pipeline Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {blueprint.nodes.map((node, idx) => (
          <div key={node.id} className="flex flex-col sm:flex-row items-stretch gap-2">
            <div className="flex-1">
              <ArchitectureNode
                node={node}
                index={idx}
                isActive={activeNode?.id === node.id}
                onSelect={() => setSelectedNodeId(node.id)}
              />
            </div>

            {idx < blueprint.nodes.length - 1 && (
              <div
                aria-hidden="true"
                className={`flex items-center justify-center text-[#06B6D4] shrink-0 ${
                  prefersReducedMotion ? '' : 'animate-flow-pulse'
                }`}
              >
                <ArrowRight className="w-4 h-4 hidden sm:block" />
                <ArrowDown className="w-4 h-4 sm:hidden" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Interactive Node Detail Inspector */}
      {activeNode && (
        <div className="rounded-2xl bg-[#070710]/85 border border-[rgba(6,182,212,0.3)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono-tech uppercase tracking-wider text-[#06B6D4]">
              Active Stage :: {activeNode.title}
            </span>
            <p className="text-sm text-[#F8FAFC] mt-1 leading-relaxed">{activeNode.detailNote}</p>
          </div>
          <span className="text-[11px] font-mono-tech text-[#C4B5FD] shrink-0">
            Hover or click any stage
          </span>
        </div>
      )}
    </div>
  );
};
