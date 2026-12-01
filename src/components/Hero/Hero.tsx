import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, Download, Mail, Terminal } from 'lucide-react';
import { personalInfo } from '../../data/personal';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import type { SocialLinkConfig } from '../../types';
import { SocialActionButtons } from '../UI/SocialActionButtons';
import { EngineeringCanvas } from './EngineeringCanvas';
import { HolographicEditor } from './HolographicEditor';

interface HeroProps {
  onDownloadResume: () => void;
  onUnconfiguredSocial: (item: SocialLinkConfig) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onDownloadResume,
  onUnconfiguredSocial
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }, heroRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-14 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center relative z-10">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-6 space-y-6">
          {/* Small Professional Label */}
          <div className="hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#2563EB]/40 bg-[#101A2B]/80 backdrop-blur-md">
            <Terminal className="w-3.5 h-3.5 text-[#06B6D4]" />
            <span className="text-xs font-mono-code font-semibold tracking-wider text-[#60A5FA]">
              {personalInfo.heroLabel}
            </span>
          </div>

          {/* Identity */}
          <div className="hero-stagger space-y-2">
            <p className="text-sm sm:text-base font-medium tracking-wide text-[#06B6D4]">
              {personalInfo.name} · {personalInfo.title}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.1]">
              <span className="block text-[#F8FAFC]">{personalInfo.headlineTop}</span>
              <span className="block text-gradient-dotnet mt-1">{personalInfo.headlineBottom}</span>
            </h1>
          </div>

          {/* Description */}
          <p className="hero-stagger text-base sm:text-lg text-[#A6B4C8] leading-relaxed max-w-xl">
            {personalInfo.heroDescription}
          </p>

          {/* Professional Tags */}
          <div className="hero-stagger flex flex-wrap gap-2.5">
            {personalInfo.heroTags.map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1.5 rounded-xl text-xs font-mono-code font-medium bg-[#142138]/90 border border-[#60A5FA]/20 text-[#F8FAFC]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Primary CTAs */}
          <div className="hero-stagger flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold tracking-wide bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-[0_10px_28px_rgba(37,99,235,0.38)] hover:shadow-[0_12px_34px_rgba(6,182,212,0.48)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold tracking-wide studio-glass border border-[#60A5FA]/30 hover:border-[#06B6D4]/70 text-[#F8FAFC] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#06B6D4]" />
              <span>DOWNLOAD RESUME</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold tracking-wide border border-[#60A5FA]/20 bg-[#101A2B]/80 hover:border-[#60A5FA]/50 text-[#A6B4C8] hover:text-[#F8FAFC] transition-all duration-200 cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[#60A5FA]" />
              <span>CONTACT ME</span>
            </button>
          </div>

          {/* Configurable Social Links */}
          <div className="hero-stagger pt-2 flex items-center gap-3">
            <span className="text-xs font-mono-code uppercase tracking-wider text-[#A6B4C8]/80">
              Connect:
            </span>
            <SocialActionButtons includeEmail onUnconfiguredClick={onUnconfiguredSocial} />
          </div>
        </div>

        {/* RIGHT COLUMN — Interactive 3D Engineering Lattice + Holographic Editor */}
        <div className="lg:col-span-6 relative flex items-center justify-center min-h-[380px] sm:min-h-[450px]">
          <EngineeringCanvas />
          <HolographicEditor />
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        className="mt-12 flex justify-center relative z-10"
      >
        <button
          type="button"
          onClick={() => scrollTo('about')}
          className="inline-flex flex-col items-center gap-1.5 text-xs font-mono-code text-[#A6B4C8] hover:text-[#60A5FA] transition-colors cursor-pointer"
          aria-label="Scroll down to About section"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown className="w-4 h-4 text-[#06B6D4]" />
        </button>
      </motion.div>
    </section>
  );
};
