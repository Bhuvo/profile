import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left'
}) => {
  const isCentered = align === 'center';

  return (
    <div className={`mb-12 ${isCentered ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}`}>
      <div
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[rgba(139,92,246,0.28)] bg-[#0C1020] text-[#C4B5FD] text-xs font-mono-tech uppercase tracking-wider mb-4 ${
          isCentered ? 'mx-auto' : ''
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4]" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#F8FAFC] leading-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3.5 text-base sm:text-lg text-[#94A3B8] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
