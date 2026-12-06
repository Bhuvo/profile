import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/Icons';
import { NeuralNetwork } from '../components/NeuralNetwork';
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
        {/* LEFT: Command Center Intro & CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            {profile.availability.isOpen && (
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0C1020] border border-[rgba(139,92,246,0.35)] text-xs font-mono-tech text-[#C4B5FD]">
                <span className="w-2 h-2 rounded-full bg-[#06B6D4] animate-pulse" />
                <span>{profile.availability.label}</span>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#12152A]/85 border border-[rgba(139,92,246,0.2)] text-xs font-mono-tech text-[#94A3B8]">
              <MapPin className="w-3.5 h-3.5 text-[#06B6D4]" />
              <span>{profile.location}</span>
            </span>
          </div>

          <div className="space-y-3">
            <p className="text-xs sm:text-sm font-mono-tech uppercase tracking-wider text-[#06B6D4]">
              {profile.hero.supportingText}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.45rem] font-bold tracking-tight leading-[1.08] text-[#F8FAFC]">
              Engineering Intelligence.{' '}
              <span className="text-gradient-ai">Building What&apos;s Next.</span>
            </h1>
          </div>

          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-xl">
            {profile.hero.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white shadow-[0_12px_30px_rgba(139,92,246,0.35)] hover:brightness-110 transition-all cursor-pointer"
            >
              <span>Explore AI Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-[rgba(139,92,246,0.3)] bg-[#12152A]/85 hover:border-[#06B6D4]/55 text-[#F8FAFC] transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#06B6D4]" />
              <span>Download Resume</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium border border-[rgba(139,92,246,0.2)] bg-[#0C1020] hover:border-[#06B6D4]/45 text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[#C4B5FD]" />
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
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(139,92,246,0.2)] bg-[#0C1020] hover:text-[#F8FAFC] hover:border-[#06B6D4]/45 transition-colors cursor-pointer"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </button>
                <button
                  type="button"
                  onClick={() => onPlaceholderLinkClick('LinkedIn profile URL')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(139,92,246,0.2)] bg-[#0C1020] hover:text-[#F8FAFC] hover:border-[#06B6D4]/45 transition-colors cursor-pointer"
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
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(139,92,246,0.2)] bg-[#0C1020] hover:text-[#F8FAFC]"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.social.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(139,92,246,0.2)] bg-[#0C1020] hover:text-[#F8FAFC]"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </>
            )}
            <a
              href={`mailto:${profile.social.email}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(139,92,246,0.2)] bg-[#0C1020] hover:text-[#F8FAFC] hover:border-[#06B6D4]/45 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#06B6D4]" />
              <span>Email</span>
            </a>
          </div>
        </motion.div>

        {/* RIGHT: Interactive Neural Network Core */}
        <div className="lg:col-span-6">
          <NeuralNetwork />
          <p className="mt-3 text-center text-[11px] font-mono-tech text-[#94A3B8]">
            {profile.demoDisclaimer}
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
          className="inline-flex flex-col items-center gap-1.5 text-xs font-mono-tech text-[#94A3B8] hover:text-[#06B6D4] transition-colors cursor-pointer"
          aria-label="Scroll down to About section"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-4 h-4 text-[#8B5CF6]" />
        </button>
      </motion.div>
    </section>
  );
};
