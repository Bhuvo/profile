import React from 'react';
import { Bot, Cpu, Database, Smartphone, Sparkles, Terminal } from 'lucide-react';
import type { DemoVariant } from '../data/demos';

interface BrowserMockupProps {
  variant: DemoVariant;
  domain: string;
  screenshotUrl?: string;
  compact?: boolean;
}

export const BrowserMockup: React.FC<BrowserMockupProps> = ({
  variant,
  domain,
  screenshotUrl,
  compact = false
}) => {
  return (
    <div className="rounded-2xl border border-[rgba(255,255,255,0.14)] bg-[#080810] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
      {/* Browser Top Chrome */}
      <div className="px-3.5 py-2.5 bg-[#10101C] border-b border-[rgba(255,255,255,0.1)] flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/75" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/75" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/75" />
        </div>
        <div className="flex-1 max-w-[230px] mx-auto px-3 py-1 rounded-md bg-[#080810] border border-[rgba(255,255,255,0.08)] text-[10px] font-mono-tech text-[#A1A1AA] text-center truncate">
          {domain}
        </div>
        <span className="w-8 shrink-0" />
      </div>

      {/* Custom Screenshot or Distinct Identity Preview */}
      {screenshotUrl ? (
        <img
          src={screenshotUrl}
          alt={`${variant} portfolio preview`}
          loading="lazy"
          className={`w-full object-cover ${compact ? 'h-40' : 'h-56'}`}
        />
      ) : variant === 'python' ? (
        <div className={`p-4 bg-[#080B12] ${compact ? 'space-y-2.5' : 'space-y-3.5'}`}>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono-tech text-[#22D3EE]">
              <Terminal className="w-3 h-3" />
              Python &amp; GenAI
            </span>
            <span className="px-2 py-0.5 rounded bg-[#22D3EE]/12 text-[9px] font-mono-tech text-[#22D3EE]">
              FastAPI · LLMs
            </span>
          </div>
          <p className="font-display text-sm font-bold text-[#F8FAFC]">
            Turning Ideas Into Intelligent Software.
          </p>
          <div className="rounded-xl bg-[#0D1320] border border-[rgba(148,163,184,0.16)] p-2.5 font-mono-tech text-[10px] leading-relaxed text-[#94A3B8]">
            <div>
              <span className="text-[#3B82F6]">class</span>{' '}
              <span className="text-[#22D3EE]">IntelligentSystem</span>:
            </div>
            <div className="pl-3 text-[#E2E8F0]">stack = [&quot;Python&quot;, &quot;FastAPI&quot;, &quot;RAG&quot;]</div>
          </div>
        </div>
      ) : variant === 'flutter' ? (
        <div className={`p-4 bg-[#080A12] ${compact ? 'space-y-2.5' : 'space-y-3.5'}`}>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono-tech text-[#38BDF8]">
              <Smartphone className="w-3 h-3" />
              Flutter Mobile
            </span>
            <span className="px-2 py-0.5 rounded bg-[#8B5CF6]/18 text-[9px] font-mono-tech text-[#A78BFA]">
              Android · iOS
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 items-center">
            <div className="col-span-2 space-y-1.5">
              <p className="font-display text-sm font-bold text-[#F8FAFC] leading-snug">
                Crafting Mobile Experiences.
              </p>
              <div className="flex flex-wrap gap-1">
                <span className="px-1.5 py-0.5 rounded bg-[#141B2D] text-[9px] font-mono-tech text-[#38BDF8]">
                  Dart
                </span>
                <span className="px-1.5 py-0.5 rounded bg-[#141B2D] text-[9px] font-mono-tech text-[#A78BFA]">
                  Firebase
                </span>
              </div>
            </div>
            {/* Mini Smartphone Frame */}
            <div className="rounded-xl border border-[#8B5CF6]/45 bg-[#101525] p-1.5 space-y-1">
              <div className="h-5 rounded-md bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]" />
              <div className="h-2 rounded bg-[#1E293B]" />
              <div className="h-2 w-3/4 rounded bg-[#1E293B]" />
            </div>
          </div>
        </div>
      ) : (
        <div className={`p-4 bg-[#070710] ${compact ? 'space-y-2.5' : 'space-y-3.5'}`}>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono-tech text-[#C4B5FD]">
              <Sparkles className="w-3 h-3 text-[#06B6D4]" />
              AI Command Center
            </span>
            <span className="px-2 py-0.5 rounded bg-[#06B6D4]/12 text-[9px] font-mono-tech text-[#06B6D4]">
              RAG · Agents
            </span>
          </div>
          <p className="font-display text-sm font-bold text-[#F8FAFC]">
            Engineering Intelligence.
          </p>
          {/* Mini Neural Node Strip */}
          <div className="flex items-center justify-between gap-1.5 pt-1">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#12152A] border border-[#8B5CF6]/35 text-[9px] font-mono-tech text-[#C4B5FD]">
              <Cpu className="w-2.5 h-2.5" /> LLMs
            </span>
            <span className="h-[1px] flex-1 bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]" />
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#12152A] border border-[#06B6D4]/35 text-[9px] font-mono-tech text-[#06B6D4]">
              <Database className="w-2.5 h-2.5" /> RAG
            </span>
            <span className="h-[1px] flex-1 bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6]" />
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#12152A] border border-[#8B5CF6]/35 text-[9px] font-mono-tech text-[#A78BFA]">
              <Bot className="w-2.5 h-2.5" /> Agents
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
