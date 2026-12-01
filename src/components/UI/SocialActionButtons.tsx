import React from 'react';
import { Mail } from 'lucide-react';
import { socialLinks } from '../../data/social';
import type { SocialLinkConfig } from '../../types';
import { GithubIcon, LinkedinIcon } from './Icons';

interface SocialActionButtonsProps {
  onUnconfiguredClick: (item: SocialLinkConfig) => void;
  compact?: boolean;
  includeEmail?: boolean;
}

export const SocialActionButtons: React.FC<SocialActionButtonsProps> = ({
  onUnconfiguredClick,
  compact = false,
  includeEmail = false
}) => {
  const visibleLinks = socialLinks.filter((link) => includeEmail || link.id !== 'email');

  const getIcon = (id: SocialLinkConfig['id']) => {
    if (id === 'github') return <GithubIcon className="w-4 h-4" />;
    if (id === 'linkedin') return <LinkedinIcon className="w-4 h-4" />;
    return <Mail className="w-4 h-4" />;
  };

  return (
    <div className="flex items-center gap-2">
      {visibleLinks.map((link) => {
        if (link.url) {
          return (
            <a
              key={link.id}
              href={link.url}
              target={link.id === 'email' ? undefined : '_blank'}
              rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
              aria-label={link.label}
              title={link.label}
              className={`inline-flex items-center gap-2 rounded-xl border border-[#60A5FA]/20 bg-[#142138]/70 hover:border-[#06B6D4]/60 hover:bg-[#142138] text-[#A6B4C8] hover:text-[#F8FAFC] transition-all duration-200 ${
                compact ? 'p-2' : 'px-3.5 py-2 text-xs font-medium'
              }`}
            >
              {getIcon(link.id)}
              {!compact && <span>{link.label}</span>}
            </a>
          );
        }

        return (
          <button
            key={link.id}
            type="button"
            onClick={() => onUnconfiguredClick(link)}
            aria-label={`${link.label} (configure link)`}
            title={link.placeholderHint}
            className={`inline-flex items-center gap-2 rounded-xl border border-[#60A5FA]/15 bg-[#142138]/50 hover:border-[#60A5FA]/45 text-[#A6B4C8] hover:text-[#F8FAFC] transition-all duration-200 cursor-pointer ${
              compact ? 'p-2' : 'px-3.5 py-2 text-xs font-medium'
            }`}
          >
            {getIcon(link.id)}
            {!compact && <span>{link.label}</span>}
          </button>
        );
      })}
    </div>
  );
};
