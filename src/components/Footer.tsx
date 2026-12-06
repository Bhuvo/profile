import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { DevFolioLogo } from './DevFolioLogo';
import { InstagramIcon, WhatsAppIcon } from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[rgba(255,255,255,0.12)] bg-[#080810] px-4 sm:px-6 lg:px-8 py-14">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <DevFolioLogo />
            <p className="text-sm text-[#A1A1AA] max-w-sm leading-relaxed">
              {siteConfig.tagline} {siteConfig.supportingStatement}
            </p>
            <p className="text-xs font-mono-tech text-[#06B6D4]">
              {siteConfig.footerStatement}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2 space-y-2.5">
            <p className="text-xs font-mono-tech uppercase tracking-wider text-[#F8FAFC]">
              Navigation
            </p>
            <ul className="space-y-2 text-sm text-[#A1A1AA]">
              {siteConfig.navigation.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className="hover:text-[#06B6D4] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Demos & Packages */}
          <div className="md:col-span-2 space-y-2.5">
            <p className="text-xs font-mono-tech uppercase tracking-wider text-[#F8FAFC]">
              Demos
            </p>
            <ul className="space-y-2 text-sm text-[#A1A1AA]">
              {siteConfig.demos.map((demo) => (
                <li key={demo.id}>
                  <a
                    href={demo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#A78BFA] transition-colors"
                  >
                    {demo.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Instagram */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-mono-tech uppercase tracking-wider text-[#F8FAFC]">
              Connect
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[rgba(255,255,255,0.14)] bg-[#151526] text-xs font-medium text-[#F8FAFC] hover:border-[#8B5CF6]/55 transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-[#A78BFA]" />
                <span>{siteConfig.instagramHandle}</span>
              </a>

              {siteConfig.whatsappNumber && (
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[rgba(255,255,255,0.14)] bg-[#151526] text-xs font-medium text-[#F8FAFC] hover:border-[#06B6D4]/55 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#06B6D4]" />
                  <span>WhatsApp</span>
                </a>
              )}

              {siteConfig.businessEmail && (
                <a
                  href={`mailto:${siteConfig.businessEmail}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[rgba(255,255,255,0.14)] bg-[#151526] text-xs font-medium text-[#F8FAFC] hover:border-[#06B6D4]/55 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#06B6D4]" />
                  <span>Email</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(255,255,255,0.12)] text-xs font-mono-tech text-[#A1A1AA] hover:text-[#F8FAFC] cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5 text-[#06B6D4]" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-[rgba(255,255,255,0.1)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#A1A1AA]">
          <p>
            © {CURRENT_YEAR} {siteConfig.brandName}. All rights reserved.
          </p>
          <p className="font-mono-tech text-[#A78BFA]">
            Portfolios starting at {siteConfig.startingPrice}
          </p>
        </div>
      </div>
    </footer>
  );
};
