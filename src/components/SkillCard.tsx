import React from 'react';
import {
  Bot,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Layers,
  Server,
  Sparkles,
  Terminal,
  Workflow
} from 'lucide-react';
import type { TechStackCategory } from '../data/profile';

interface SkillCardProps {
  category: TechStackCategory;
}

const CATEGORY_ICON: Record<string, React.ReactNode> = {
  programming: <Code2 className="w-5 h-5 text-[#C4B5FD]" />,
  genai: <Sparkles className="w-5 h-5 text-[#06B6D4]" />,
  'llm-eng': <Cpu className="w-5 h-5 text-[#8B5CF6]" />,
  agents: <Bot className="w-5 h-5 text-[#06B6D4]" />,
  ml: <BrainCircuit className="w-5 h-5 text-[#3B82F6]" />,
  'backend-infra': <Server className="w-5 h-5 text-[#C4B5FD]" />
};

function getBadgeIcon(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes('vector') || lower.includes('postgres') || lower.includes('sql')) {
    return <Database className="w-3.5 h-3.5 text-[#06B6D4]" />;
  }
  if (lower.includes('agent') || lower.includes('mcp') || lower.includes('tool')) {
    return <Workflow className="w-3.5 h-3.5 text-[#8B5CF6]" />;
  }
  if (lower.includes('torch') || lower.includes('tensor') || lower.includes('scikit')) {
    return <BrainCircuit className="w-3.5 h-3.5 text-[#3B82F6]" />;
  }
  if (lower.includes('rag') || lower.includes('embed') || lower.includes('langchain')) {
    return <Layers className="w-3.5 h-3.5 text-[#06B6D4]" />;
  }
  return <Terminal className="w-3.5 h-3.5 text-[#C4B5FD]" />;
}

export const SkillCard: React.FC<SkillCardProps> = ({ category }) => {
  return (
    <div className="ai-glass ai-card-hover rounded-2xl p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="p-2.5 rounded-xl bg-[#0C1020] border border-[rgba(139,92,246,0.22)]">
            {CATEGORY_ICON[category.id] ?? <Cpu className="w-5 h-5 text-[#8B5CF6]" />}
          </div>
          <span className="text-[11px] font-mono-tech text-[#94A3B8]">
            {category.items.length} tools
          </span>
        </div>

        <h3 className="font-display text-lg font-bold text-[#F8FAFC]">{category.title}</h3>
        <p className="mt-1.5 text-sm text-[#94A3B8] leading-relaxed">{category.subtitle}</p>
      </div>

      <div className="mt-5 pt-4 border-t border-[rgba(139,92,246,0.15)] flex flex-wrap gap-2">
        {category.items.map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#070710]/85 border border-[rgba(139,92,246,0.2)] hover:border-[#06B6D4]/50 text-xs font-medium text-[#F8FAFC] transition-colors"
          >
            {getBadgeIcon(item)}
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
};
