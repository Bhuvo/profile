import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, Mail, MapPin, Smartphone } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/Icons';
import { PhoneMockup } from '../components/PhoneMockup';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface HeroProps {
  onDownloadResume: () => void;
  onPlaceholderLinkClick: (label: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onDownloadResume,
  onPlaceholderLinkClick
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const primaryApp = profile.projects[0]; // Food Delivery App
  const secondaryApp = profile.projects[3]; // Finance & Expense Tracker

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* LEFT: Developer Intro & CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            {profile.availability.isOpen && (
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#101525] border border-[#8B5CF6]/35 text-xs font-mono-tech text-[#A78BFA]">
                <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
                <span>{profile.availability.label}</span>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141B2D]/80 border border-[rgba(148,163,184,0.16)] text-xs font-mono-tech text-[#94A3B8]">
              <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>{profile.location}</span>
            </span>
          </div>

          <div className="space-y-3">
            <p className="text-xs sm:text-sm font-mono-tech uppercase tracking-wider text-[#38BDF8]">
              {profile.hero.supportingText}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.45rem] font-bold tracking-tight leading-[1.08] text-[#F8FAFC]">
              Crafting Mobile Experiences{' '}
              <span className="text-gradient-flutter">That Matter.</span>
            </h1>
          </div>

          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-xl">
            {profile.hero.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => scrollTo('apps')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white shadow-[0_12px_30px_rgba(139,92,246,0.35)] hover:brightness-110 transition-all cursor-pointer"
            >
              <span>Explore My Apps</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-[rgba(148,163,184,0.2)] bg-[#141B2D]/80 hover:border-[#8B5CF6]/50 text-[#F8FAFC] transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#38BDF8]" />
              <span>Download Resume</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium border border-[rgba(148,163,184,0.16)] bg-[#101525] hover:border-[#38BDF8]/45 text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[#A78BFA]" />
              <span>Let&apos;s Connect</span>
            </button>
          </div>

          {/* Social Links */}
          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-mono-tech text-[#94A3B8]">
            <span>Connect:</span>
            {profile.social.isPlaceholder ? (
              <>
                <button
                  type="button"
                  onClick={() => onPlaceholderLinkClick('GitHub profile URL')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(148,163,184,0.15)] bg-[#101525] hover:text-[#F8FAFC] hover:border-[#8B5CF6]/40 transition-colors cursor-pointer"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </button>
                <button
                  type="button"
                  onClick={() => onPlaceholderLinkClick('LinkedIn profile URL')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(148,163,184,0.15)] bg-[#101525] hover:text-[#F8FAFC] hover:border-[#8B5CF6]/40 transition-colors cursor-pointer"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </button>
              </>
            ) : (
              <>
                <a
                  href={profile.social.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(148,163,184,0.15)] bg-[#101525] hover:text-[#F8FAFC] transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.social.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(148,163,184,0.15)] bg-[#101525] hover:text-[#F8FAFC] transition-colors"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </>
            )}
            <a
              href={`mailto:${profile.social.email}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(148,163,184,0.15)] bg-[#101525] hover:text-[#F8FAFC] hover:border-[#38BDF8]/40 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Email</span>
            </a>
          </div>
        </motion.div>

        {/* RIGHT: Multiple Floating Smartphone Mockups */}
        <div className="lg:col-span-6 relative flex flex-col items-center justify-center py-4">
          <div
            aria-hidden="true"
            className="absolute inset-6 rounded-full bg-gradient-to-tr from-[#8B5CF6]/20 via-[#38BDF8]/15 to-transparent blur-3xl pointer-events-none"
          />

          {/* Floating Badge Chips */}
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#101525]/95 border border-[#8B5CF6]/35 shadow-lg absolute top-2 right-2 lg:right-4 z-20"
          >
            <Smartphone className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span className="text-[11px] font-mono-tech text-[#F8FAFC]">
              Android &amp; iOS · 60fps
            </span>
          </motion.div>

          <div className="relative flex items-center justify-center gap-4 w-full">
            {/* Primary Floating Phone Mockup */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: [0, -6, 0] }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.4 }
                  : { opacity: { duration: 0.5 }, y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' } }
              }
              className="relative z-10"
            >
              <PhoneMockup
                appTitle={primaryApp.title}
                screen={primaryApp.screens[0]}
                accentFrom={primaryApp.accentFrom}
                accentTo={primaryApp.accentTo}
                size="md"
              />
            </motion.div>

            {/* Secondary Floating Phone Mockup (visible on sm+ viewports) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: [0, 6, 0] }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.4 }
                  : { opacity: { duration: 0.5, delay: 0.1 }, y: { duration: 5.8, repeat: Infinity, ease: 'easeInOut' } }
              }
              className="hidden sm:block relative z-0 -ml-10 mt-12 opacity-90"
            >
              <PhoneMockup
                appTitle={secondaryApp.title}
                screen={secondaryApp.screens[0]}
                accentFrom={secondaryApp.accentFrom}
                accentTo={secondaryApp.accentTo}
                size="sm"
              />
            </motion.div>
          </div>

          <p className="mt-5 text-center text-[11px] font-mono-tech text-[#94A3B8]">
            {profile.demoNotice}
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="mt-10 flex justify-center relative z-10"
      >
        <button
          type="button"
          onClick={() => scrollTo('about')}
          className="inline-flex flex-col items-center gap-1.5 text-xs font-mono-tech text-[#94A3B8] hover:text-[#38BDF8] transition-colors cursor-pointer"
          aria-label="Scroll down to About section"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-4 h-4 text-[#A78BFA]" />
        </button>
      </motion.div>
    </section>
  );
};
