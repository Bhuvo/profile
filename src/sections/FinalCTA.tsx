import React from 'react';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { InstagramIcon, WhatsAppIcon } from '../components/Icons';
import { siteConfig } from '../data/siteConfig';

export const FinalCTA: React.FC = () => {
  const scrollToDemos = () => {
    document.getElementById('demos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="order"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-t border-[rgba(255,255,255,0.12)] overflow-hidden"
    >
      {/* Large Violet & Cyan Ambient Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/18 via-[#080810] to-[#06B6D4]/16 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Strong Conversion CTA */}
        <div className="lg:col-span-5 space-y-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#151526] border border-[#8B5CF6]/40 text-xs font-mono-tech text-[#06B6D4]">
            Starting at {siteConfig.startingPrice}
          </span>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F8FAFC] leading-tight">
            Ready to Build Your{' '}
            <span className="text-gradient-brand">Digital Identity?</span>
          </h2>

          <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
            Your skills deserve more than a resume. Let&apos;s turn your professional journey into a portfolio that makes an impression.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white shadow-[0_14px_34px_rgba(139,92,246,0.38)] hover:brightness-110 transition-all"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Start Your Portfolio</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={scrollToDemos}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold bg-[#151526] border border-[rgba(255,255,255,0.16)] hover:border-[#06B6D4]/55 text-[#F8FAFC] transition-colors cursor-pointer"
            >
              <span>Explore Our Demos</span>
              <ArrowRight className="w-4 h-4 text-[#06B6D4]" />
            </button>
          </div>

          {/* Direct Channels */}
          <div className="pt-4 border-t border-[rgba(255,255,255,0.12)] flex flex-wrap gap-2.5">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#10101C] border border-[rgba(255,255,255,0.14)] text-xs font-medium text-[#F8FAFC] hover:border-[#8B5CF6]/50"
            >
              <InstagramIcon className="w-4 h-4 text-[#A78BFA]" />
              <span>DM {siteConfig.instagramHandle}</span>
            </a>

            {siteConfig.whatsappNumber && (
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#10101C] border border-[rgba(255,255,255,0.14)] text-xs font-medium text-[#F8FAFC] hover:border-[#06B6D4]/50"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#06B6D4]" />
                <span>WhatsApp Inquiry</span>
              </a>
            )}

            {siteConfig.businessEmail && (
              <a
                href={`mailto:${siteConfig.businessEmail}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#10101C] border border-[rgba(255,255,255,0.14)] text-xs font-medium text-[#F8FAFC] hover:border-[#06B6D4]/50"
              >
                <Mail className="w-4 h-4 text-[#06B6D4]" />
                <span>{siteConfig.businessEmail}</span>
              </a>
            )}
          </div>
        </div>

        {/* Right: Order Request Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
};
