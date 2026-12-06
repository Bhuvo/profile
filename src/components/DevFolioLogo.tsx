import React from 'react';

interface DevFolioLogoProps {
  compact?: boolean;
}

export const DevFolioLogo: React.FC<DevFolioLogoProps> = ({ compact = false }) => {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="df-logo-grad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="34" height="34" rx="10" fill="#10101C" stroke="url(#df-logo-grad)" strokeWidth="1.5" />
        <path d="M13 12L8.5 18L13 24" stroke="#A78BFA" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23 12L27.5 18L23 24" stroke="#06B6D4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M19.5 11L16.5 25" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
      </svg>

      {!compact && (
        <span className="font-display text-lg font-bold tracking-tight text-[#F8FAFC]">
          DevFolio <span className="text-gradient-brand">Studio</span>
        </span>
      )}
    </span>
  );
};
