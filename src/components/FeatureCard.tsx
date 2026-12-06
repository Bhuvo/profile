import React from 'react';

interface FeatureCardProps {
  number?: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  number,
  title,
  description,
  icon
}) => {
  return (
    <div className="studio-card studio-card-hover rounded-2xl p-6 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-5">
          <div className="w-11 h-11 rounded-xl bg-[#10101C] border border-[rgba(255,255,255,0.14)] flex items-center justify-center">
            {icon}
          </div>
          {number && (
            <span className="text-xs font-mono-tech text-[#A78BFA]">{number}</span>
          )}
        </div>
        <h3 className="font-display text-lg font-bold text-[#F8FAFC]">{title}</h3>
        <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">{description}</p>
      </div>
    </div>
  );
};
