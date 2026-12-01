import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { NAV_ITEMS } from '../../data/navigation';
import { personalInfo } from '../../data/personal';
import type { SocialLinkConfig } from '../../types';
import { SocialActionButtons } from '../UI/SocialActionButtons';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onUnconfiguredSocial: (item: SocialLinkConfig) => void;
}

export const Footer: React.FC<FooterProps> = ({ onUnconfiguredSocial }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (sectionId: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[#60A5FA]/15 bg-[#080D18]/95 px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-xl font-bold tracking-tight text-[#F8FAFC]">
              S. LALITHA
            </p>
            <p className="mt-1 text-sm text-[#A6B4C8]">{personalInfo.footerTagline}</p>
          </div>

          <SocialActionButtons includeEmail onUnconfiguredClick={onUnconfiguredSocial} />
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-6 gap-y-2 border-y border-[#60A5FA]/10 py-5"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="text-xs sm:text-sm text-[#A6B4C8] hover:text-[#60A5FA] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#A6B4C8]">
          <p>
            © {CURRENT_YEAR} {personalInfo.name}. All rights reserved.
          </p>
          <p className="font-mono-code text-[#60A5FA]">
            C# Developer · .NET Software Engineer
          </p>
        </div>
      </div>
    </footer>
  );
};
