import React from 'react';
import {
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  FileText,
  Globe,
  Layers,
  ListChecks,
  Play,
  ScanText,
  Scissors,
  Search,
  Server,
  Sparkles,
  Target,
  Waypoints,
  Wrench
} from 'lucide-react';
import type { ArchitectureStepNode } from '../data/architectures';

interface ArchitectureNodeProps {
  node: ArchitectureStepNode;
  index: number;
  isActive: boolean;
  onSelect: () => void;
}

const ICON_MAP: Record<ArchitectureStepNode['iconKey'], React.ReactNode> = {
  file: <FileText className="w-4 h-4 text-[#C4B5FD]" />,
  scan: <ScanText className="w-4 h-4 text-[#06B6D4]" />,
  scissors: <Scissors className="w-4 h-4 text-[#8B5CF6]" />,
  vector: <Waypoints className="w-4 h-4 text-[#06B6D4]" />,
  database: <Database className="w-4 h-4 text-[#3B82F6]" />,
  search: <Search className="w-4 h-4 text-[#06B6D4]" />,
  cpu: <Cpu className="w-4 h-4 text-[#8B5CF6]" />,
  sparkles: <Sparkles className="w-4 h-4 text-[#06B6D4]" />,
  target: <Target className="w-4 h-4 text-[#C4B5FD]" />,
  bot: <Bot className="w-4 h-4 text-[#8B5CF6]" />,
  list: <ListChecks className="w-4 h-4 text-[#06B6D4]" />,
  wrench: <Wrench className="w-4 h-4 text-[#3B82F6]" />,
  play: <Play className="w-4 h-4 text-[#06B6D4]" />,
  check: <CheckCircle2 className="w-4 h-4 text-emerald-400" />,
  globe: <Globe className="w-4 h-4 text-[#06B6D4]" />,
  server: <Server className="w-4 h-4 text-[#8B5CF6]" />,
  layers: <Layers className="w-4 h-4 text-[#3B82F6]" />
};

export const ArchitectureNode: React.FC<ArchitectureNodeProps> = ({
  node,
  index,
  isActive,
  onSelect
}) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={onSelect}
      className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer ${
        isActive
          ? 'bg-[#12152A] border-[#06B6D4] shadow-[0_0_24px_rgba(6,182,212,0.2)]'
          : 'bg-[#0C1020]/90 border-[rgba(139,92,246,0.2)] hover:border-[#8B5CF6]/50'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="p-2 rounded-xl bg-[#070710] border border-[rgba(139,92,246,0.22)]">
          {ICON_MAP[node.iconKey]}
        </div>
        <span className="text-[10px] font-mono-tech text-[#94A3B8]">
          STAGE {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <h4 className="font-display text-sm font-bold text-[#F8FAFC]">{node.title}</h4>
      <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">{node.shortExplanation}</p>
    </button>
  );
};
