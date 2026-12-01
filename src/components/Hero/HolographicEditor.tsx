import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Cpu, Database, Server } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const HolographicEditor: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const codeLines = [
    { num: '01', text: 'namespace Lalitha.Engineering.Core;', tone: 'text-[#60A5FA]' },
    { num: '02', text: '', tone: 'text-[#A6B4C8]' },
    { num: '03', text: 'public sealed class SolutionEngine', tone: 'text-[#F8FAFC]' },
    { num: '04', text: '{', tone: 'text-[#A6B4C8]' },
    { num: '05', text: '    private readonly IDataStore _database;', tone: 'text-[#93C5FD]' },
    { num: '06', text: '', tone: 'text-[#A6B4C8]' },
    { num: '07', text: '    public async Task<OperationResult> ExecuteAsync(', tone: 'text-[#06B6D4]' },
    { num: '08', text: '        ApplicationRequest request)', tone: 'text-[#F8FAFC]' },
    { num: '09', text: '    {', tone: 'text-[#A6B4C8]' },
    { num: '10', text: '        var validated = ValidateInput(request);', tone: 'text-[#E2E8F0]' },
    { num: '11', text: '        return await _database.PersistReliableAsync(validated);', tone: 'text-[#60A5FA]' },
    { num: '12', text: '    }', tone: 'text-[#A6B4C8]' },
    { num: '13', text: '}', tone: 'text-[#A6B4C8]' }
  ];

  return (
    <div className="relative w-full max-w-[540px] mx-auto py-4">
      {/* Electric blue & cyan ambient glow behind holographic editor */}
      <div
        aria-hidden="true"
        className="absolute inset-6 rounded-3xl bg-gradient-to-tr from-[#2563EB]/25 via-[#06B6D4]/20 to-[#8B5CF6]/20 blur-3xl animate-pulse-slow"
      />

      {/* Lightweight SVG circuit lines for architecture connectivity */}
      <svg
        aria-hidden="true"
        className="hidden sm:block absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)] pointer-events-none opacity-45"
        viewBox="0 0 560 440"
        fill="none"
      >
        <path
          d="M40 95 H115 L145 125"
          stroke="#06B6D4"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <path
          d="M520 340 H445 L415 310"
          stroke="#2563EB"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <circle cx="40" cy="95" r="3.5" fill="#06B6D4" />
        <circle cx="520" cy="340" r="3.5" fill="#60A5FA" />
      </svg>

      {/* Floating Architecture Badges */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl studio-glass-strong border border-[#06B6D4]/35 shadow-lg absolute -top-2 right-4 z-20"
      >
        <Code2 className="w-3.5 h-3.5 text-[#06B6D4]" />
        <span className="text-[11px] font-mono-code font-semibold text-[#F8FAFC]">C# · .NET</span>
      </motion.div>

      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl studio-glass-strong border border-[#2563EB]/40 shadow-lg absolute -bottom-2 left-4 z-20"
      >
        <Database className="w-3.5 h-3.5 text-[#60A5FA]" />
        <span className="text-[11px] font-mono-code font-semibold text-[#F8FAFC]">
          SQL · Relational &amp; Document DB
        </span>
      </motion.div>

      {/* Holographic Code Editor Window */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="relative z-10 rounded-2xl studio-glass-strong border border-[#60A5FA]/30 shadow-[0_24px_60px_rgba(2,6,23,0.75)] overflow-hidden"
      >
        {/* Editor Title Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#080D18]/80 border-b border-[#60A5FA]/15">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 text-xs font-mono-code text-[#A6B4C8]">
              SolutionEngine.cs
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-[#2563EB]/20 border border-[#2563EB]/40 text-[10px] font-mono-code text-[#60A5FA]">
            C# / .NET
          </span>
        </div>

        {/* Code Body */}
        <div className="p-4 sm:p-5 font-mono-code text-[11px] sm:text-xs leading-relaxed overflow-x-auto bg-[#080D18]/55">
          {codeLines.map((line) => (
            <div key={line.num} className="flex items-center gap-4 min-h-[1.35rem]">
              <span className="select-none text-[#A6B4C8]/40 w-5 text-right shrink-0">
                {line.num}
              </span>
              <code className={`${line.tone} whitespace-pre`}>{line.text || ' '}</code>
            </div>
          ))}
        </div>

        {/* Connected Architecture Flow Strip */}
        <div className="px-4 py-3 bg-[#101A2B]/90 border-t border-[#60A5FA]/15 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-code">
          <div className="flex items-center gap-1.5 text-[#A6B4C8]">
            <Server className="w-3.5 h-3.5 text-[#06B6D4]" />
            <span>Client UI</span>
            <ArrowRight className="w-3 h-3 text-[#60A5FA]" />
            <Cpu className="w-3.5 h-3.5 text-[#60A5FA]" />
            <span className="text-[#F8FAFC]">.NET Logic</span>
            <ArrowRight className="w-3 h-3 text-[#60A5FA]" />
            <Database className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <span>SQL / DB</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Build Ready
          </span>
        </div>
      </motion.div>
    </div>
  );
};
