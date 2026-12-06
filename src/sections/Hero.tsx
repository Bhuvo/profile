import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { BrowserMockup } from '../components/BrowserMockup';
import { InstagramIcon } from '../components/Icons';
import { siteConfig } from '../data/siteConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const Hero: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [pythonDemo, flutterDemo, aiDemo] = siteConfig.demos;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* LEFT: Agency Positioning & CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#10101C] border border-[rgba(255,255,255,0.14)] text-xs font-mono-tech uppercase tracking-wider text-[#A78BFA]">
              <Sparkles className="w-3.5 h-3.5 text-[#06B6D4]" />
              <span>{siteConfig.hero.brandLabel}</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#151526] border border-[#8B5CF6]/35 text-xs font-mono-tech text-[#06B6D4]">
              {siteConfig.hero.pricingPill}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.7rem] font-bold tracking-tight leading-[1.06] text-[#F8FAFC]">
            {siteConfig.hero.headlineLine1}
            <span className="block text-gradient-brand mt-1">
              {siteConfig.hero.headlineHighlight}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-xl">
            {siteConfig.hero.description}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white shadow-[0_14px_34px_rgba(139,92,246,0.38)] hover:brightness-110 transition-all"
            >
              <span>{siteConfig.hero.primaryCta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => scrollTo('demos')}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold bg-[#151526] border border-[rgba(255,255,255,0.16)] hover:border-[#06B6D4]/55 text-[#F8FAFC] transition-colors cursor-pointer"
            >
              <span>{siteConfig.hero.secondaryCta}</span>
              <ArrowRight className="w-4 h-4 text-[#06B6D4]" />
            </button>
          </div>

          {/* Instagram Link */}
          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-mono-tech text-[#A1A1AA]">
            <span>Order via Instagram DM:</span>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#10101C] border border-[rgba(255,255,255,0.14)] text-[#F8FAFC] hover:border-[#8B5CF6]/55 transition-colors"
            >
              <InstagramIcon className="w-3.5 h-3.5 text-[#A78BFA]" />
              <span>{siteConfig.instagramHandle}</span>
            </a>
          </div>
        </motion.div>

        {/* RIGHT: Floating Composition of 3 Distinct Portfolio Previews */}
        <div className="lg:col-span-6 relative space-y-4">
          <div
            aria-hidden="true"
            className="absolute inset-6 rounded-full bg-gradient-to-tr from-[#8B5CF6]/20 via-[#06B6D4]/15 to-transparent blur-3xl pointer-events-none"
          />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <BrowserMockup
                variant={pythonDemo.variant}
                domain={pythonDemo.previewDomain}
                compact
              />
            </motion.div>

            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="sm:mt-6"
            >
              <BrowserMockup
                variant={flutterDemo.variant}
                domain={flutterDemo.previewDomain}
                compact
              />
            </motion.div>
          </div>

          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10 sm:w-5/6 sm:mx-auto"
          >
            <BrowserMockup
              variant={aiDemo.variant}
              domain={aiDemo.previewDomain}
              compact
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="mt-12 flex justify-center relative z-10"
      >
        <button
          type="button"
          onClick={() => scrollTo('value-prop')}
          className="inline-flex flex-col items-center gap-1.5 text-xs font-mono-tech text-[#A1A1AA] hover:text-[#06B6D4] transition-colors cursor-pointer"
          aria-label="Scroll to explore DevFolio Studio"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-4 h-4 text-[#A78BFA]" />
        </button>
      </motion.div>
    </section>
  );
};
