import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

export const BeforeAfter: React.FC = () => {
  const [sliderPercent, setSliderPercent] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSliderPercent(Math.min(92, Math.max(8, Math.round(raw))));
  };

  return (
    <section
      id="before-after"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-t border-[rgba(255,255,255,0.1)]"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Before & After Showcase"
          title="Transform Your Professional Presence."
          subtitle="Illustrative comparison showing how the same sample developer profile transforms from a plain text resume into a modern digital identity."
          align="center"
        />

        {/* Interactive Draggable Comparison Frame */}
        <div
          ref={containerRef}
          onPointerDown={(e) => {
            isDragging.current = true;
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (isDragging.current) updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            isDragging.current = false;
          }}
          onPointerLeave={() => {
            isDragging.current = false;
          }}
          className="relative rounded-3xl border border-[rgba(255,255,255,0.16)] bg-[#10101C] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.65)] select-none touch-pan-y"
        >
          {/* Base Layer: AFTER (Premium DevFolio Studio Portfolio) */}
          <div className="p-6 sm:p-10 bg-gradient-to-br from-[#080810] via-[#10101C] to-[#151526] min-h-[380px] sm:min-h-[420px] flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full text-[11px] font-mono-tech bg-[#06B6D4]/15 border border-[#06B6D4]/35 text-[#06B6D4]">
                AFTER · DEVFOLIO STUDIO DESIGN
              </span>
              <span className="text-xs font-mono-tech text-[#A78BFA]">Sample Profile</span>
            </div>

            <div className="my-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 space-y-3">
                <span className="inline-block px-2.5 py-1 rounded-md bg-[#8B5CF6]/20 text-[11px] font-mono-tech text-[#A78BFA]">
                  Python &amp; Backend Developer
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                  Sample Developer Identity
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  Structured hero positioning, interactive project case studies, categorized tech stack, and effortless recruiter contact flow.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {['Python', 'FastAPI', 'PostgreSQL', 'React'].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono-tech bg-[#151526] border border-[#8B5CF6]/35 text-[#F8FAFC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-5 rounded-2xl bg-[#151526] border border-[rgba(255,255,255,0.14)] p-4 space-y-2.5">
                <p className="text-xs font-mono-tech text-[#06B6D4]">Featured Project Card</p>
                <p className="font-display text-base font-bold text-[#F8FAFC]">
                  API Analytics Service
                </p>
                <p className="text-xs text-[#A1A1AA]">
                  Clear problem statement, architecture summary &amp; repository CTA.
                </p>
              </div>
            </div>

            <div className="text-[11px] font-mono-tech text-[#A1A1AA]">
              Responsive on Mobile, Tablet &amp; Desktop
            </div>
          </div>

          {/* Clipped Overlay: BEFORE (Plain Outdated Profile) */}
          <div
            className="absolute inset-0 bg-[#E2E8F0] text-[#1E293B] p-6 sm:p-10 min-h-[380px] sm:min-h-[420px] flex flex-col justify-between"
            style={{ clipPath: `inset(0 ${100 - sliderPercent}% 0 0)` }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full text-[11px] font-mono-tech bg-[#CBD5E1] text-[#334155]">
                BEFORE · PLAIN RESUME / TEXT LINK
              </span>
            </div>

            <div className="my-6 max-w-xl space-y-3">
              <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] font-serif">
                Sample Developer — Resume.pdf
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Plain unformatted text list of skills (Python, SQL, HTML), static bullet points, no visual project previews, and hard to browse on a mobile phone from Instagram or LinkedIn.
              </p>
              <div className="p-3 border border-[#94A3B8] bg-white/80 text-xs text-[#334155] font-mono-tech">
                Skills: Python, FastAPI, PostgreSQL, React
                <br />
                Projects: API Analytics Service (see attached document)
              </div>
            </div>

            <div className="text-[11px] font-mono-tech text-[#475569]">
              Static document layout · Low visual differentiation
            </div>
          </div>

          {/* Draggable Divider Handle */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#8B5CF6] to-[#06B6D4] pointer-events-none"
            style={{ left: `${sliderPercent}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#080810] border-2 border-[#06B6D4] shadow-[0_0_20px_rgba(6,182,212,0.65)] flex items-center justify-center text-[#F8FAFC]">
              <MoveHorizontal className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Accessible Range Slider Control */}
        <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
          <label
            htmlFor="before-after-range"
            className="text-xs font-mono-tech text-[#A1A1AA]"
          >
            Drag slider to compare ({sliderPercent}% Before / {100 - sliderPercent}% After):
          </label>
          <input
            id="before-after-range"
            type="range"
            min={8}
            max={92}
            value={sliderPercent}
            onChange={(e) => setSliderPercent(Number(e.target.value))}
            className="w-56 accent-[#8B5CF6] cursor-pointer"
          />
        </div>
      </div>
    </section>
  );
};
