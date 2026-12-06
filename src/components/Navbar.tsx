import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { profile } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import { GithubIcon, LinkedinIcon } from './Icons';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' }
];

interface NavbarProps {
  onDownloadResume: () => void;
  onPlaceholderLinkClick: (label: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onDownloadResume,
  onPlaceholderLinkClick
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(['hero', ...NAV_LINKS.map((l) => l.id)], 150);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080B12]/85 backdrop-blur-xl border-b border-[rgba(148,163,184,0.15)] py-3 shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => scrollTo('hero')}
            className="flex items-center gap-2 text-lg font-bold tracking-tight text-[#F8FAFC] cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
            <span>{profile.name}</span>
          </button>
          <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech bg-[#111827] border border-[rgba(148,163,184,0.18)] text-[#22D3EE]">
            {profile.studioBrand} · {profile.demoNumber}
          </span>
        </div>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className={`relative px-3 py-1.5 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                  isActive ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-x-2 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#22D3EE] to-[#3B82F6]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2">
          {profile.social.isPlaceholder ? (
            <>
              <button
                type="button"
                onClick={() => onPlaceholderLinkClick('GitHub profile URL')}
                aria-label="GitHub profile (configurable placeholder)"
                className="p-2 rounded-lg border border-[rgba(148,163,184,0.15)] bg-[#111827]/70 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#22D3EE]/40 transition-colors cursor-pointer"
              >
                <GithubIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onPlaceholderLinkClick('LinkedIn profile URL')}
                aria-label="LinkedIn profile (configurable placeholder)"
                className="p-2 rounded-lg border border-[rgba(148,163,184,0.15)] bg-[#111827]/70 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#22D3EE]/40 transition-colors cursor-pointer"
              >
                <LinkedinIcon className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <a
                href={profile.social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-2 rounded-lg border border-[rgba(148,163,184,0.15)] bg-[#111827]/70 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#22D3EE]/40 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={profile.social.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-2 rounded-lg border border-[rgba(148,163,184,0.15)] bg-[#111827]/70 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#22D3EE]/40 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </>
          )}

          <button
            type="button"
            onClick={onDownloadResume}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#22D3EE] to-[#3B82F6] text-[#080B12] hover:brightness-110 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden p-2 rounded-xl border border-[rgba(148,163,184,0.18)] bg-[#111827]/80 text-[#F8FAFC] cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden border-t border-[rgba(148,163,184,0.15)] bg-[#080B12]/95 backdrop-blur-xl"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-3">
              <div className="grid grid-cols-2 gap-1.5">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => scrollTo(link.id)}
                      className={`text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#22D3EE]/12 text-[#22D3EE] border border-[#22D3EE]/30'
                          : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#111827]'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-[rgba(148,163,184,0.15)] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onDownloadResume();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#22D3EE] to-[#3B82F6] text-[#080B12] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resume</span>
                </button>
                <span className="text-[11px] font-mono-tech text-[#94A3B8]">
                  {profile.demoNumber}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
