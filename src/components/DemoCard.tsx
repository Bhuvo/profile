import React from 'react';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import type { PortfolioDemoItem } from '../data/demos';
import { BrowserMockup } from './BrowserMockup';

interface DemoCardProps {
  demo: PortfolioDemoItem;
}

export const DemoCard: React.FC<DemoCardProps> = ({ demo }) => {
  return (
    <article className="studio-card studio-card-hover rounded-3xl p-6 flex flex-col justify-between h-full relative overflow-hidden">
      {/* Subtle top-corner ambient glow unique to each demo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 w-44 h-44 rounded-full blur-3xl opacity-25"
        style={{
          background: `radial-gradient(circle, ${demo.accentPrimary}, ${demo.accentSecondary})`
        }}
      />

      <div className="space-y-5 relative z-10">
        {/* Demo Number & Category Row */}
        <div className="flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono-tech font-semibold border"
            style={{
              borderColor: `${demo.accentPrimary}55`,
              backgroundColor: `${demo.accentPrimary}18`,
              color: demo.accentPrimary
            }}
          >
            <span>DEMO</span>
            <span>{demo.demoNumber}</span>
          </span>

          <span className="px-2.5 py-1 rounded-lg bg-[#10101C] border border-[rgba(255,255,255,0.1)] text-[11px] font-mono-tech text-[#A1A1AA]">
            {demo.category}
          </span>
        </div>

        {/* Custom Browser Window Mockup */}
        <BrowserMockup
          variant={demo.variant}
          domain={demo.previewDomain}
          screenshotUrl={demo.screenshotUrl}
        />

        {/* Title & Description */}
        <div>
          <h3 className="font-display text-xl font-bold text-[#F8FAFC]">{demo.title}</h3>
          <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">{demo.description}</p>
        </div>

        {/* Technology Tags */}
        <div className="flex flex-wrap gap-1.5">
          {demo.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg text-[11px] font-mono-tech bg-[#080810]/85 border border-[rgba(255,255,255,0.12)] text-[#F8FAFC]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Key Highlights */}
        <ul className="space-y-1.5 pt-1">
          {demo.features.slice(0, 3).map((feat) => (
            <li key={feat} className="flex items-center gap-2 text-xs text-[#E4E4E7]">
              <CheckCircle2
                className="w-3.5 h-3.5 shrink-0"
                style={{ color: demo.accentSecondary }}
              />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Live Preview External CTA */}
      <div className="mt-6 pt-4 border-t border-[rgba(255,255,255,0.1)] relative z-10">
        <a
          href={demo.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Live Preview of ${demo.title} (opens in a new tab)`}
          className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
          style={{
            background: `linear-gradient(135deg, ${demo.accentPrimary}, ${demo.accentSecondary})`
          }}
        >
          <span>{demo.buttonLabel}</span>
          <ExternalLink className="w-4 h-4 shrink-0" />
        </a>
      </div>
    </article>
  );
};
