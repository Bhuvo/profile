import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Play, Terminal } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface CodeEditorProps {
  filename: string;
  code: string;
}

const TOKEN_RULES: { regex: RegExp; className: string }[] = [
  { regex: /\b(class|def|self|return)\b/g, className: 'text-[#3B82F6] font-semibold' },
  { regex: /\b(IntelligentSystem|__init__|build)\b/g, className: 'text-[#22D3EE]' },
  { regex: /"[^"]*"/g, className: 'text-[#A5F3FC]' }
];

function highlightPythonLine(line: string): React.ReactNode {
  if (!line.trim()) return ' ';

  // Tokenize cleanly by matching keywords, identifiers, and string literals in one pass
  const combined =
    /("[^"]*"|\b(?:class|def|self|return|IntelligentSystem|__init__|build)\b)/g;
  const parts = line.split(combined);

  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith('"') && part.endsWith('"')) {
      return (
        <span key={idx} className={TOKEN_RULES[2].className}>
          {part}
        </span>
      );
    }
    if (/^(class|def|self|return)$/.test(part)) {
      return (
        <span key={idx} className={TOKEN_RULES[0].className}>
          {part}
        </span>
      );
    }
    if (/^(IntelligentSystem|__init__|build)$/.test(part)) {
      return (
        <span key={idx} className={TOKEN_RULES[1].className}>
          {part}
        </span>
      );
    }
    return (
      <span key={idx} className="text-[#E2E8F0]">
        {part}
      </span>
    );
  });
}

export const CodeEditor: React.FC<CodeEditorProps> = ({ filename, code }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [copied, setCopied] = useState(false);
  const [outputVisible, setOutputVisible] = useState(true);

  const lines = code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.12 }}
      className="relative w-full max-w-xl mx-auto"
    >
      {/* Soft Linear/Raycast style backdrop glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#22D3EE]/15 via-[#3B82F6]/12 to-transparent blur-2xl pointer-events-none"
      />

      <div className="relative rounded-2xl border border-[rgba(148,163,184,0.18)] bg-[#0D1320]/95 shadow-[0_24px_60px_rgba(0,0,0,0.65)] overflow-hidden">
        {/* Editor Top Bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[rgba(148,163,184,0.15)] bg-[#111827]/90">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/75 shrink-0" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/75 shrink-0" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/75 shrink-0" />
            <span className="ml-2 text-xs font-mono-tech text-[#94A3B8] truncate">
              {filename}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setOutputVisible((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono-tech text-[#22D3EE] bg-[#22D3EE]/10 border border-[#22D3EE]/25 hover:bg-[#22D3EE]/15 transition-colors cursor-pointer"
              aria-label="Toggle sample output preview"
            >
              <Play className="w-3 h-3" />
              <span>Run</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-mono-tech text-[#94A3B8] hover:text-[#F8FAFC] border border-[rgba(148,163,184,0.15)] transition-colors cursor-pointer"
              aria-label="Copy Python code snippet"
            >
              {copied ? (
                <Check className="w-3 h-3 text-[#22D3EE]" />
              ) : (
                <Copy className="w-3 h-3" />
              )}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Code Lines */}
        <div className="p-4 sm:p-5 overflow-x-auto font-mono-tech text-xs sm:text-[13px] leading-6 bg-[#080B12]/70">
          {lines.map((line, index) => (
            <div key={index} className="flex items-start gap-4 min-w-max">
              <span className="select-none w-5 text-right text-[#94A3B8]/40 shrink-0">
                {index + 1}
              </span>
              <code className="whitespace-pre">{highlightPythonLine(line)}</code>
            </div>
          ))}
        </div>

        {/* Interactive Console Output Strip */}
        {outputVisible && (
          <div className="px-4 sm:px-5 py-3 border-t border-[rgba(148,163,184,0.15)] bg-[#0D1320] flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech">
            <div className="flex items-center gap-2 text-[#94A3B8]">
              <Terminal className="w-3.5 h-3.5 text-[#22D3EE] shrink-0" />
              <span className="text-[#22D3EE]">&gt;&gt;&gt;</span>
              <span className="text-[#F8FAFC]">
                IntelligentSystem().build()
              </span>
              <span className="text-[#94A3B8]">-&gt;</span>
              <span className="text-[#A5F3FC]">&quot;Ideas into intelligent software&quot;</span>
            </div>
            <span className="text-[11px] text-[#94A3B8]">Python 3.12</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};
