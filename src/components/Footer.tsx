import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { GithubIcon, LinkedinIcon } from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'architecture', label: 'AI Lab' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'contact', label: 'Contact' }
];

interface FooterProps {
  onPlaceholderLinkClick: (label: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onPlaceholderLinkClick }) => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[rgba(139,92,246,0.18)] bg-[#070710] px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-display text-lg font-bold text-[#F8FAFC]">{profile.name}</span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech bg-[#12152A] border border-[rgba(139,92,246,0.25)] text-[#C4B5FD]">
                {profile.studioBrand} · Demo 03
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[#94A3B8]">{profile.footerText}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {profile.social.isPlaceholder ? (
              <>
                <button
                  type="button"
                  onClick={() => onPlaceholderLinkClick('GitHub profile URL')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[rgba(139,92,246,0.2)] bg-[#12152A]/75 text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </button>
                <button
                  type="button"
                  onClick={() => onPlaceholderLinkClick('LinkedIn profile URL')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[rgba(139,92,246,0.2)] bg-[#12152A]/75 text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </button>
              </>
            ) : (
              <>
                <a
                  href={profile.social.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[rgba(139,92,246,0.2)] bg-[#12152A]/75 text-xs text-[#94A3B8] hover:text-[#F8FAFC]"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.social.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[rgba(139,92,246,0.2)] bg-[#12152A]/75 text-xs text-[#94A3B8] hover:text-[#F8FAFC]"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </>
            )}

            <a
              href={`mailto:${profile.social.email}`}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[rgba(139,92,246,0.2)] bg-[#12152A]/75 text-xs text-[#94A3B8] hover:text-[#F8FAFC]"
            >
              <Mail className="w-4 h-4 text-[#06B6D4]" />
              <span>Email</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#8B5CF6]/35 bg-[#0C1020] text-xs font-medium text-[#C4B5FD] hover:bg-[#8B5CF6]/15 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-6 gap-y-2 py-5 border-y border-[rgba(139,92,246,0.14)]"
        >
          {FOOTER_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollTo(link.id)}
              className="text-xs sm:text-sm text-[#94A3B8] hover:text-[#06B6D4] transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#94A3B8]">
          <p>
            © {CURRENT_YEAR} {profile.name}. {profile.demoDisclaimer}
          </p>
          <p className="font-mono-tech text-[#06B6D4]">{profile.location}</p>
        </div>
      </div>
    </footer>
  );
};
