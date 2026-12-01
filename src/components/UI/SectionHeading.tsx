import React from 'react';
import { Terminal } from 'lucide-react';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  centered?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  highlight,
  subtitle,
  centered = false
}) => {
  return (
    <div className={`mb-12 md:mb-14 ${centered ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono-code font-semibold tracking-wider uppercase mb-4 border border-[#2563EB]/35 bg-[#2563EB]/10 text-[#60A5FA] ${
            centered ? 'mx-auto' : ''
          }`}
        >
          <Terminal className="w-3.5 h-3.5 text-[#06B6D4]" />
          <span>{eyebrow}</span>
        </div>
      )}

      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F8FAFC] leading-tight">
        <span>{title}</span>
        {highlight && (
          <>
            {' '}
            <span className="text-gradient-dotnet">{highlight}</span>
          </>
        )}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base md:text-lg text-[#A6B4C8] leading-relaxed">{subtitle}</p>
      )}

      <div
        className={`mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-[#06B6D4] ${
          centered ? 'mx-auto' : ''
        }`}
      />
    </div>
  );
};
