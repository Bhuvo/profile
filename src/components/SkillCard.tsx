import React from 'react';
import {
  Bot,
  Boxes,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  Server,
  Sparkles,
  Terminal,
  Workflow
} from 'lucide-react';
import type { SkillCategory } from '../data/profile';

interface SkillCardProps {
  category: SkillCategory;
}

const CATEGORY_ICON: Record<string, React.ReactNode> = {
  programming: <Code2 className="w-5 h-5 text-[#22D3EE]" />,
  backend: <Server className="w-5 h-5 text-[#3B82F6]" />,
  genai: <Sparkles className="w-5 h-5 text-[#22D3EE]" />,
  aiml: <Cpu className="w-5 h-5 text-[#3B82F6]" />,
  tools: <Terminal className="w-5 h-5 text-[#22D3EE]" />
};

function getSkillBadgeIcon(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes('sql') || lower.includes('mongo') || lower.includes('postgres')) {
    return <Database className="w-3.5 h-3.5 text-[#22D3EE]" />;
  }
  if (lower.includes('git')) {
    return <GitBranch className="w-3.5 h-3.5 text-[#3B82F6]" />;
  }
  if (lower.includes('docker')) {
    return <Boxes className="w-3.5 h-3.5 text-[#22D3EE]" />;
  }
  if (lower.includes('langchain') || lower.includes('rag') || lower.includes('llm')) {
    return <Workflow className="w-3.5 h-3.5 text-[#22D3EE]" />;
  }
  if (lower.includes('openai') || lower.includes('hugging') || lower.includes('prompt')) {
    return <Bot className="w-3.5 h-3.5 text-[#3B82F6]" />;
  }
  if (lower.includes('fast') || lower.includes('django') || lower.includes('flask')) {
    return <Layers className="w-3.5 h-3.5 text-[#22D3EE]" />;
  }
  if (lower.includes('javascript') || lower.includes('python')) {
    return <FileCode2 className="w-3.5 h-3.5 text-[#3B82F6]" />;
  }
  return <Braces className="w-3.5 h-3.5 text-[#94A3B8]" />;
}

export const SkillCard: React.FC<SkillCardProps> = ({ category }) => {
  return (
    <div className="surface-card surface-card-hover rounded-2xl p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="p-2.5 rounded-xl bg-[#0D1320] border border-[rgba(148,163,184,0.15)]">
            {CATEGORY_ICON[category.id] ?? <Code2 className="w-5 h-5 text-[#22D3EE]" />}
          </div>
          <span className="text-[11px] font-mono-tech text-[#94A3B8]">
            {category.skills.length} tools
          </span>
        </div>

        <h3 className="text-lg font-semibold text-[#F8FAFC]">{category.title}</h3>
        <p className="mt-1.5 text-sm text-[#94A3B8] leading-relaxed">{category.subtitle}</p>
      </div>

      <div className="mt-5 pt-4 border-t border-[rgba(148,163,184,0.12)] flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill.name}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#080B12]/80 border border-[rgba(148,163,184,0.15)] hover:border-[#22D3EE]/40 text-xs font-medium text-[#F8FAFC] transition-colors"
          >
            {getSkillBadgeIcon(skill.name)}
            <span>{skill.name}</span>
          </span>
        ))}
      </div>
    </div>
  );
};
