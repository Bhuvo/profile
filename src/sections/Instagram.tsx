import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { DevFolioLogo } from '../components/DevFolioLogo';
import { InstagramIcon } from '../components/Icons';
import { SectionHeading } from '../components/SectionHeading';
import { siteConfig } from '../data/siteConfig';

export const Instagram: React.FC = () => {
  return (
    <section
      id="instagram"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-t border-[rgba(255,255,255,0.1)]"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Instagram Community"
          title="Let's Connect on Instagram."
          subtitle="Follow DevFolio Studio for developer portfolio inspiration, website showcases, design ideas, and new demo releases."
          align="center"
        />

        <div className="studio-card rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-5">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#8B5CF6] via-[#EC4899] to-[#06B6D4] p-[2.5px] shrink-0 shadow-[0_14px_34px_rgba(139,92,246,0.3)]">
              <div className="w-full h-full rounded-[1.35rem] bg-[#080810] flex items-center justify-center">
                <DevFolioLogo compact />
              </div>
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10101C] border border-[rgba(255,255,255,0.14)] text-xs font-mono-tech text-[#06B6D4]">
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>{siteConfig.instagramHandle}</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">
                {siteConfig.brandName}
              </h3>
              <p className="text-sm text-[#A1A1AA] max-w-md leading-relaxed">
                {siteConfig.tagline} DM us your role &amp; preferred demo style to get started with a portfolio starting at {siteConfig.startingPrice}.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-2.5 shrink-0">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white shadow-[0_12px_30px_rgba(139,92,246,0.35)] hover:brightness-110 transition-all"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Follow {siteConfig.instagramHandle}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech text-[#A78BFA]">
              <Sparkles className="w-3 h-3 text-[#06B6D4]" />
              Primary order &amp; inquiry channel
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
