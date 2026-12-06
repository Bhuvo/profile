import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { GithubIcon, LinkedinIcon } from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'apps', label: 'Apps' },
  { id: 'experience', label: 'Experience' },
  { id: 'process', label: 'Process' },
  { id: 'education', label: 'Education' },
  { id: 'github', label: 'GitHub' },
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
    <footer className="relative z-10 border-t border-[rgba(148,163,184,0.15)] bg-[#080A12] px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-display text-lg font-bold text-[#F8FAFC]">{profile.name}</span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech bg-[#141B2D] border border-[rgba(148,163,184,0.18)] text-[#A78BFA]">
                {profile.studioBrand} · Demo 02
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[#94A3B8]">{profile.footerStatement}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {profile.social.isPlaceholder ? (
              <>
                <button
                  type="button"
                  onClick={() => onPlaceholderLinkClick('GitHub profile URL')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#141B2D]/70 text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </button>
                <button
                  type="button"
                  onClick={() => onPlaceholderLinkClick('LinkedIn profile URL')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#141B2D]/70 text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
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
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#141B2D]/70 text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.social.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#141B2D]/70 text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </>
            )}

            <a
              href={`mailto:${profile.social.email}`}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#141B2D]/70 text-xs text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#38BDF8]" />
              <span>Email</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#8B5CF6]/35 bg-[#101525] text-xs font-medium text-[#A78BFA] hover:bg-[#8B5CF6]/12 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-6 gap-y-2 py-5 border-y border-[rgba(148,163,184,0.12)]"
        >
          {FOOTER_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollTo(link.id)}
              className="text-xs sm:text-sm text-[#94A3B8] hover:text-[#38BDF8] transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#94A3B8]">
          <p>
            © {CURRENT_YEAR} {profile.name}. {profile.demoNotice}
          </p>
          <p className="font-mono-tech text-[#38BDF8]">{profile.location}</p>
        </div>
      </div>
    </footer>
  );
};
