import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, BrainCircuit, Cpu, Database, MessageSquareCode, Sparkles, Workflow } from 'lucide-react';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const NODE_COORDS: { x: number; y: number }[] = [
  { x: 50, y: 12 }, // LLMs (top)
  { x: 84, y: 31 }, // RAG (top-right)
  { x: 84, y: 69 }, // AI Agents (bottom-right)
  { x: 50, y: 88 }, // ML (bottom)
  { x: 16, y: 69 }, // NLP (bottom-left)
  { x: 16, y: 31 }  // Automation (top-left)
];

const NODE_ICONS: Record<string, React.ReactNode> = {
  llms: <Cpu className="w-4 h-4 text-[#C4B5FD]" />,
  rag: <Database className="w-4 h-4 text-[#06B6D4]" />,
  agents: <Bot className="w-4 h-4 text-[#8B5CF6]" />,
  ml: <BrainCircuit className="w-4 h-4 text-[#3B82F6]" />,
  nlp: <MessageSquareCode className="w-4 h-4 text-[#06B6D4]" />,
  automation: <Workflow className="w-4 h-4 text-[#C4B5FD]" />
};

export const NeuralNetwork: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const nodes = profile.hero.neuralNodes;
  const [activeId, setActiveId] = useState<string>(nodes[0]?.id ?? 'llms');
  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0];

  return (
    <div className="relative w-full max-w-[500px] mx-auto">
      {/* Ambient Violet/Cyan Core Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#8B5CF6]/20 via-[#06B6D4]/15 to-[#3B82F6]/15 blur-3xl pointer-events-none"
      />

      <div className="relative rounded-3xl ai-glass p-5 sm:p-6 shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
        {/* Command Center Header */}
        <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#94A3B8] pb-3 border-b border-[rgba(139,92,246,0.18)]">
          <span className="inline-flex items-center gap-2 text-[#C4B5FD]">
            <span className="w-2 h-2 rounded-full bg-[#06B6D4] animate-pulse" />
            AI INTELLIGENCE GRAPH
          </span>
          <span>6 Connected Domains</span>
        </div>

        {/* Neural Network Graph Canvas */}
        <div className="relative w-full aspect-square max-h-[340px] my-3">
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <defs>
              <linearGradient id="neural-line" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>

            {/* Outer orbital ring */}
            <circle
              cx="50"
              cy="50"
              r="36"
              fill="none"
              stroke="rgba(139,92,246,0.22)"
              strokeWidth="0.35"
              strokeDasharray="2 2"
            />

            {/* Connections from center (50,50) to each node */}
            {NODE_COORDS.map((coord, idx) => {
              const node = nodes[idx];
              const isSelected = node?.id === activeId;
              return (
                <line
                  key={node?.id ?? idx}
                  x1="50"
                  y1="50"
                  x2={coord.x}
                  y2={coord.y}
                  stroke={isSelected ? '#06B6D4' : 'url(#neural-line)'}
                  strokeOpacity={isSelected ? 0.95 : 0.4}
                  strokeWidth={isSelected ? 0.75 : 0.45}
                  className={prefersReducedMotion ? '' : 'animate-flow-pulse'}
                />
              );
            })}
          </svg>

          {/* Central AI Neural Core */}
          <motion.div
            animate={prefersReducedMotion ? undefined : { scale: [1, 1.04, 1] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] p-[2px] shadow-[0_0_35px_rgba(139,92,246,0.45)] z-10"
          >
            <div className="w-full h-full rounded-full bg-[#070710]/95 flex flex-col items-center justify-center text-center p-2">
              <Sparkles className="w-5 h-5 text-[#06B6D4] mb-0.5" />
              <span className="text-[10px] font-mono-tech font-bold text-[#F8FAFC] leading-tight">
                AI CORE
              </span>
            </div>
          </motion.div>

          {/* 6 Interactive Floating Domain Nodes */}
          {nodes.map((node, idx) => {
            const coord = NODE_COORDS[idx] ?? { x: 50, y: 50 };
            const isSelected = node.id === activeId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => setActiveId(node.id)}
                style={{ left: `${coord.x}%`, top: `${coord.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-mono-tech transition-all cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#12152A] border-[#06B6D4] text-[#F8FAFC] shadow-[0_0_20px_rgba(6,182,212,0.35)] scale-105'
                    : 'bg-[#0C1020]/90 border-[rgba(139,92,246,0.28)] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#8B5CF6]/60'
                }`}
              >
                {NODE_ICONS[node.id] ?? <Cpu className="w-3.5 h-3.5 text-[#8B5CF6]" />}
                <span>{node.label}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Node Telemetry Readout */}
        {activeNode && (
          <div className="rounded-2xl bg-[#070710]/90 border border-[rgba(139,92,246,0.22)] p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono-tech font-semibold text-[#06B6D4]">
                Node :: {activeNode.label}
              </span>
              <span className="text-[11px] font-mono-tech text-[#C4B5FD]">
                {activeNode.stack}
              </span>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed">{activeNode.role}</p>
          </div>
        )}
      </div>
    </div>
  );
};
