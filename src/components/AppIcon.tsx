import React from 'react';
import { Briefcase, HeartPulse, Sparkles, Users, UtensilsCrossed, Wallet } from 'lucide-react';
import type { MobileAppProject } from '../data/projects';

interface AppIconProps {
  iconType: MobileAppProject['iconType'];
  accentFrom: string;
  accentTo: string;
  size?: 'sm' | 'md' | 'lg';
}

export const AppIcon: React.FC<AppIconProps> = ({
  iconType,
  accentFrom,
  accentTo,
  size = 'md'
}) => {
  const sizeClass =
    size === 'lg' ? 'w-14 h-14 rounded-2xl' : size === 'sm' ? 'w-9 h-9 rounded-xl' : 'w-11 h-11 rounded-xl';
  const iconClass = size === 'lg' ? 'w-7 h-7' : size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';

  const renderGlyph = () => {
    switch (iconType) {
      case 'food':
        return <UtensilsCrossed className={`${iconClass} text-white`} />;
      case 'health':
        return <HeartPulse className={`${iconClass} text-white`} />;
      case 'social':
        return <Users className={`${iconClass} text-white`} />;
      case 'fintech':
        return <Wallet className={`${iconClass} text-white`} />;
      case 'jobs':
        return <Briefcase className={`${iconClass} text-white`} />;
      case 'ai':
        return <Sparkles className={`${iconClass} text-white`} />;
    }
  };

  return (
    <div
      className={`${sizeClass} flex items-center justify-center shadow-[0_10px_24px_rgba(139,92,246,0.28)] shrink-0`}
      style={{
        background: `linear-gradient(135deg, ${accentFrom}, ${accentTo})`
      }}
    >
      {renderGlyph()}
    </div>
  );
};
