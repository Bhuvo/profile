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
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[rgba(255,255,255,0.14)] bg-[#10101C] text-[#A78BFA] text-xs font-mono-tech uppercase tracking-wider mb-4 ${
          isCentered ? 'mx-auto' : ''
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4]" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#F8FAFC] leading-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3.5 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
};
