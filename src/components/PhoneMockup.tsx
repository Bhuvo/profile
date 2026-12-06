import React from 'react';
import { Bell, Home, Search, User, Wifi } from 'lucide-react';
import type { MobileScreenPreview } from '../data/projects';

interface PhoneMockupProps {
  appTitle: string;
  screen: MobileScreenPreview;
  accentFrom: string;
  accentTo: string;
  size?: 'sm' | 'md' | 'lg';
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  appTitle,
  screen,
  accentFrom,
  accentTo,
  size = 'md'
}) => {
  const frameSize =
    size === 'sm'
      ? 'w-[215px]'
      : size === 'lg'
        ? 'w-[285px] sm:w-[305px]'
        : 'w-[245px]';

  return (
    <div
      className={`${frameSize} mx-auto rounded-[2.2rem] p-[7px] bg-gradient-to-b from-[#334155]/80 via-[#1E293B] to-[#0F172A] shadow-[0_24px_60px_rgba(0,0,0,0.7)] border border-[rgba(148,163,184,0.22)] select-none`}
    >
      {/* Inner Display */}
      <div className="rounded-[1.85rem] bg-[#080A12] overflow-hidden border border-[rgba(148,163,184,0.12)] flex flex-col">
        {screen.screenshotImage ? (
          <img
            src={screen.screenshotImage}
            alt={`${appTitle} — ${screen.screenName}`}
            loading="lazy"
            className="w-full h-[380px] object-cover"
          />
        ) : (
          <>
            {/* Status Bar + Dynamic Island */}
            <div className="px-4 pt-2.5 pb-2 flex items-center justify-between text-[10px] font-mono-tech text-[#94A3B8]">
              <span>9:41</span>
              <span className="w-16 h-3.5 rounded-full bg-[#141B2D] border border-[rgba(148,163,184,0.18)]" />
              <span className="inline-flex items-center gap-1">
                <Wifi className="w-2.5 h-2.5 text-[#38BDF8]" />
                <span>5G</span>
              </span>
            </div>

            {/* App Screen Content */}
            <div className="px-3.5 pb-3 pt-1 space-y-2.5 flex-1">
              {/* Header Banner */}
              <div
                className="rounded-2xl p-3 text-white shadow-md"
                style={{
                  background: `linear-gradient(135deg, ${accentFrom}CC, ${accentTo}CC)`
                }}
              >
                <p className="text-[9px] font-mono-tech uppercase tracking-wider text-white/80 truncate">
                  {appTitle}
                </p>
                <p className="text-sm font-bold leading-tight mt-0.5 truncate">
                  {screen.headerTitle}
                </p>
                <p className="text-[10px] text-white/85 mt-0.5 truncate">
                  {screen.headerSubtitle}
                </p>
              </div>

              {/* Primary Metric Strip */}
              <div className="rounded-xl bg-[#101525] border border-[rgba(148,163,184,0.15)] px-3 py-2 flex items-center justify-between">
                <span className="text-[10px] font-mono-tech text-[#94A3B8]">
                  {screen.primaryMetricLabel}
                </span>
                <span className="text-xs font-bold text-[#38BDF8]">
                  {screen.primaryMetricValue}
                </span>
              </div>

              {/* Feed / Action Cards */}
              <div className="space-y-2">
                {screen.cards.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-xl bg-[#141B2D] border border-[rgba(148,163,184,0.14)] px-3 py-2 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[#F8FAFC] truncate">
                        {card.title}
                      </p>
                      <p className="text-[10px] text-[#94A3B8] truncate">{card.subtitle}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-md text-[9px] font-mono-tech bg-[#080A12] border border-[#8B5CF6]/35 text-[#A78BFA] shrink-0">
                      {card.badge}
                    </span>
                  </div>
                ))}
              </div>

              {/* Primary Action Pill */}
              <div
                className="w-full py-2 rounded-xl text-center text-[11px] font-semibold text-white"
                style={{
                  background: `linear-gradient(90deg, ${accentFrom}, ${accentTo})`
                }}
              >
                {screen.ctaLabel}
              </div>
            </div>

            {/* Bottom Mobile Tab Bar */}
            <div className="px-5 py-2.5 bg-[#101525] border-t border-[rgba(148,163,184,0.12)] flex items-center justify-between text-[#94A3B8]">
              <Home className="w-3.5 h-3.5 text-[#A78BFA]" />
              <Search className="w-3.5 h-3.5" />
              <Bell className="w-3.5 h-3.5" />
              <User className="w-3.5 h-3.5" />
            </div>
          </>
        )}
      </div>
    </div>
  );
};
