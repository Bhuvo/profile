import React from 'react';
import {
  Braces,
  Code2,
  Database,
  Flame,
  GitBranch,
  Layers,
  Palette,
  Server,
  Smartphone,
  Sparkles,
  Wrench
} from 'lucide-react';
import type { SkillCategory } from '../data/profile';

interface SkillCardProps {
  category: SkillCategory;
}

const CATEGORY_ICON: Record<string, React.ReactNode> = {
  programming: <Code2 className="w-5 h-5 text-[#A78BFA]" />,
  mobile: <Smartphone className="w-5 h-5 text-[#38BDF8]" />,
  ecosystem: <Sparkles className="w-5 h-5 text-[#8B5CF6]" />,
  backend: <Server className="w-5 h-5 text-[#38BDF8]" />,
  databases: <Database className="w-5 h-5 text-[#A78BFA]" />,
  tools: <Wrench className="w-5 h-5 text-[#38BDF8]" />
};

function getSkillIcon(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes('flutter') || lower.includes('android') || lower.includes('ios')) {
    return <Smartphone className="w-3.5 h-3.5 text-[#38BDF8]" />;
  }
  if (lower.includes('firebase')) {
    return <Flame className="w-3.5 h-3.5 text-[#A78BFA]" />;
  }
  if (lower.includes('sql') || lower.includes('postgres')) {
    return <Database className="w-3.5 h-3.5 text-[#38BDF8]" />;
  }
  if (lower.includes('git')) {
    return <GitBranch className="w-3.5 h-3.5 text-[#A78BFA]" />;
  }
  if (lower.includes('figma')) {
    return <Palette className="w-3.5 h-3.5 text-[#38BDF8]" />;
  }
  if (lower.includes('bloc') || lower.includes('riverpod') || lower.includes('getx') || lower.includes('provider')) {
    return <Layers className="w-3.5 h-3.5 text-[#8B5CF6]" />;
  }
  return <Braces className="w-3.5 h-3.5 text-[#94A3B8]" />;
}

export const SkillCard: React.FC<SkillCardProps> = ({ category }) => {
  return (
    <div className="app-card app-card-hover rounded-2xl p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="p-2.5 rounded-xl bg-[#101525] border border-[rgba(148,163,184,0.16)]">
            {CATEGORY_ICON[category.id] ?? <Code2 className="w-5 h-5 text-[#A78BFA]" />}
          </div>
          <span className="text-[11px] font-mono-tech text-[#94A3B8]">
            {category.items.length} skills
          </span>
        </div>

        <h3 className="font-display text-lg font-bold text-[#F8FAFC]">{category.title}</h3>
        <p className="mt-1.5 text-sm text-[#94A3B8] leading-relaxed">{category.subtitle}</p>
      </div>

      <div className="mt-5 pt-4 border-t border-[rgba(148,163,184,0.12)] flex flex-wrap gap-2">
        {category.items.map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#080A12]/80 border border-[rgba(148,163,184,0.15)] hover:border-[#8B5CF6]/45 text-xs font-medium text-[#F8FAFC] transition-colors"
          >
            {getSkillIcon(item)}
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
};
