import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { CodeEditor } from '../components/CodeEditor';
import { GithubIcon, LinkedinIcon } from '../components/Icons';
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

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left: Developer introduction & CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-6 space-y-6"
        >
          {/* Availability & Location */}
          <div className="flex flex-wrap items-center gap-3">
            {profile.availability.isOpen && (
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0D1320] border border-[#22D3EE]/30 text-xs font-mono-tech text-[#22D3EE]">
                <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-pulse" />
                <span>{profile.availability.label}</span>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111827]/70 border border-[rgba(148,163,184,0.15)] text-xs font-mono-tech text-[#94A3B8]">
              <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />
              <span>{profile.location}</span>
            </span>
          </div>

          {/* Headlines */}
          <div className="space-y-3">
            <p className="text-xs sm:text-sm font-mono-tech uppercase tracking-wider text-[#22D3EE]">
              {profile.hero.supportingHeadline}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.08] text-[#F8FAFC]">
              Turning Ideas Into{' '}
              <span className="text-gradient-cyan-blue">Intelligent Software.</span>
            </h1>
          </div>

          {/* Description */}
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-xl">
            {profile.hero.description}
          </p>

          {/* Technology Badges */}
          <div className="flex flex-wrap gap-2">
            {profile.hero.techBadges.map((badge) => (
              <span
                key={badge}
                className="px-3 py-1 rounded-lg text-xs font-mono-tech bg-[#111827] border border-[rgba(148,163,184,0.15)] text-[#F8FAFC]"
              >
                {badge}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#22D3EE] to-[#3B82F6] text-[#080B12] hover:brightness-110 transition-all cursor-pointer"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-[rgba(148,163,184,0.2)] bg-[#111827]/80 hover:border-[#22D3EE]/45 text-[#F8FAFC] transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#22D3EE]" />
              <span>Download Resume</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium border border-[rgba(148,163,184,0.15)] bg-[#0D1320] hover:border-[#3B82F6]/45 text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[#3B82F6]" />
              <span>Contact Me</span>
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
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(148,163,184,0.15)] bg-[#0D1320] hover:text-[#F8FAFC] hover:border-[#22D3EE]/35 transition-colors cursor-pointer"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </button>
                <button
                  type="button"
                  onClick={() => onPlaceholderLinkClick('LinkedIn profile URL')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(148,163,184,0.15)] bg-[#0D1320] hover:text-[#F8FAFC] hover:border-[#22D3EE]/35 transition-colors cursor-pointer"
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
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(148,163,184,0.15)] bg-[#0D1320] hover:text-[#F8FAFC] transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.social.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(148,163,184,0.15)] bg-[#0D1320] hover:text-[#F8FAFC] transition-colors"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </>
            )}
            <a
              href={`mailto:${profile.social.email}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(148,163,184,0.15)] bg-[#0D1320] hover:text-[#F8FAFC] hover:border-[#22D3EE]/35 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#22D3EE]" />
              <span>Email</span>
            </a>
          </div>
        </motion.div>

        {/* Right: Python Code Editor Visual */}
        <div className="lg:col-span-6">
          <CodeEditor
            filename={profile.hero.codeSnippetTitle}
            code={profile.hero.codeSnippet}
          />
          <p className="mt-3 text-center text-[11px] font-mono-tech text-[#94A3B8]">
            {profile.demoDisclaimer}
          </p>
        </div>
      </div>

      {/* Scroll-down Indicator */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="mt-12 flex justify-center relative z-10"
      >
        <button
          type="button"
          onClick={() => scrollTo('about')}
          className="inline-flex flex-col items-center gap-1.5 text-xs font-mono-tech text-[#94A3B8] hover:text-[#22D3EE] transition-colors cursor-pointer"
          aria-label="Scroll down to About section"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-4 h-4 text-[#22D3EE]" />
        </button>
      </motion.div>
    </section>
  );
};
