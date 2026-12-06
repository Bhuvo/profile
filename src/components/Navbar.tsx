import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useActiveSection } from '../hooks/useActiveSection';
import { DevFolioLogo } from './DevFolioLogo';
import { InstagramIcon } from './Icons';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(
    siteConfig.navigation.map((item) => item.id),
    150
  );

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
          ? 'bg-[#080810]/85 backdrop-blur-xl border-b border-[rgba(255,255,255,0.12)] py-3 shadow-[0_12px_36px_rgba(0,0,0,0.55)]'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => scrollTo('home')}
          className="cursor-pointer shrink-0"
          aria-label="DevFolio Studio Home"
        >
          <DevFolioLogo />
        </button>

        {/* Center Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {siteConfig.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`relative px-3 py-1.5 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                  isActive ? 'text-[#F8FAFC]' : 'text-[#A1A1AA] hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="studio-nav-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-x-2 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="DevFolio Studio Instagram"
            className="p-2.5 rounded-xl border border-[rgba(255,255,255,0.14)] bg-[#151526]/80 text-[#A1A1AA] hover:text-[#F8FAFC] hover:border-[#8B5CF6]/55 transition-colors"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>

          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white shadow-[0_10px_26px_rgba(139,92,246,0.35)] hover:brightness-110 transition-all"
          >
            <span>Get Your Portfolio</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden p-2 rounded-xl border border-[rgba(255,255,255,0.16)] bg-[#151526]/85 text-[#F8FAFC] cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden border-t border-[rgba(255,255,255,0.12)] bg-[#080810]/95 backdrop-blur-xl"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-3">
              <div className="grid grid-cols-2 gap-1.5">
                {siteConfig.navigation.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollTo(item.id)}
                      className={`text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#8B5CF6]/18 text-[#A78BFA] border border-[#8B5CF6]/35'
                          : 'text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-[#151526]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-[rgba(255,255,255,0.12)] flex items-center justify-between gap-3">
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 flex-1 px-4 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                  <span>Get Your Portfolio on Instagram</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
