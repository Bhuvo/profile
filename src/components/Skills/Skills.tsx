import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Server,
  Terminal,
  Wrench
} from 'lucide-react';
import { getSkillCategories } from '../../data/skills';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import type { SkillCategoryId } from '../../types';
import { SectionHeading } from '../UI/SectionHeading';
import { SpotlightCard } from '../UI/SpotlightCard';

const ICON_MAP: Record<string, React.ReactNode> = {
  csharp: <Code2 className="w-5 h-5 text-[#60A5FA]" />,
  c: <Terminal className="w-5 h-5 text-[#06B6D4]" />,
  java: <Cpu className="w-5 h-5 text-[#60A5FA]" />,
  javascript: <Braces className="w-5 h-5 text-[#06B6D4]" />,
  sql: <Database className="w-5 h-5 text-[#60A5FA]" />,
  dotnet: <Layers className="w-5 h-5 text-[#2563EB]" />,
  app: <Server className="w-5 h-5 text-[#06B6D4]" />,
  html: <FileCode2 className="w-5 h-5 text-[#60A5FA]" />,
  css: <Globe className="w-5 h-5 text-[#06B6D4]" />,
  react: <Code2 className="w-5 h-5 text-[#06B6D4]" />,
  php: <Server className="w-5 h-5 text-[#8B5CF6]" />,
  mysql: <Database className="w-5 h-5 text-[#60A5FA]" />,
  nodejs: <Server className="w-5 h-5 text-[#06B6D4]" />,
  mongodb: <Database className="w-5 h-5 text-[#8B5CF6]" />,
  visualstudio: <Wrench className="w-5 h-5 text-[#60A5FA]" />,
  vscode: <Code2 className="w-5 h-5 text-[#06B6D4]" />,
  git: <GitBranch className="w-5 h-5 text-[#60A5FA]" />,
  github: <GitBranch className="w-5 h-5 text-[#06B6D4]" />,
  api: <Globe className="w-5 h-5 text-[#06B6D4]" />
};

export const Skills: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const categories = useMemo(() => getSkillCategories(), []);
  const [selectedCategory, setSelectedCategory] = useState<'all' | SkillCategoryId>('all');

  const visibleCategories = useMemo(
    () =>
      selectedCategory === 'all'
        ? categories
        : categories.filter((category) => category.id === selectedCategory),
    [categories, selectedCategory]
  );

  return (
    <section
      id="skills"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#101A2B]/40 border-y border-[#60A5FA]/10"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Technical Capabilities"
          title="MY ENGINEERING"
          highlight="TOOLKIT"
          subtitle="Verified languages, frameworks, database technologies, and engineering environments across C#/.NET and full-stack web development."
        />

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="flex flex-wrap gap-2 mb-10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)]'
                : 'studio-glass text-[#A6B4C8] hover:text-[#F8FAFC] border border-[#60A5FA]/15'
            }`}
          >
            All Categories
          </button>

          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)]'
                  : 'studio-glass text-[#A6B4C8] hover:text-[#F8FAFC] border border-[#60A5FA]/15'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Category Blocks */}
        <div className="space-y-12">
          {visibleCategories.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: catIdx * 0.04 }}
              className="space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#60A5FA]/15 pb-3">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F8FAFC]">
                    {category.title}
                  </h3>
                  <p className="text-sm text-[#A6B4C8] mt-1">{category.subtitle}</p>
                </div>
                <span className="text-xs font-mono-code text-[#06B6D4]">
                  {category.items.length} {category.items.length === 1 ? 'technology' : 'technologies'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {category.items.map((skill) => (
                  <SpotlightCard key={skill.id} className="p-5 group">
                    <div className="flex items-start gap-3.5">
                      <div className="p-2.5 rounded-xl bg-[#080D18]/85 border border-[#60A5FA]/20 group-hover:border-[#06B6D4]/55 transition-colors shrink-0">
                        {ICON_MAP[skill.iconKey] ?? <Code2 className="w-5 h-5 text-[#60A5FA]" />}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-display text-base font-semibold text-[#F8FAFC] group-hover:text-[#60A5FA] transition-colors">
                          {skill.name}
                        </h4>
                        <p className="mt-1.5 text-xs sm:text-sm text-[#A6B4C8] leading-relaxed">
                          {skill.description}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
