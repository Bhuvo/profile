import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Code2, RefreshCw, Sliders, Sparkles } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { siteConfig, type ServiceItem } from '../data/siteConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const SERVICE_ICON: Record<ServiceItem['icon'], React.ReactNode> = {
  code: <Code2 className="w-5 h-5 text-[#06B6D4]" />,
  sparkles: <Sparkles className="w-5 h-5 text-[#A78BFA]" />,
  sliders: <Sliders className="w-5 h-5 text-[#8B5CF6]" />,
  refresh: <RefreshCw className="w-5 h-5 text-[#06B6D4]" />
};

export const Services: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const scrollToDemos = () => {
    document.getElementById('demos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#10101C]/60 border-t border-[rgba(255,255,255,0.1)]"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Services"
          title={siteConfig.services.heading}
          subtitle={siteConfig.services.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {siteConfig.services.items.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="studio-card studio-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-11 h-11 rounded-xl bg-[#080810] border border-[rgba(255,255,255,0.14)] flex items-center justify-center">
                    {SERVICE_ICON[service.icon]}
                  </div>
                  <span className="text-xs font-mono-tech text-[#A78BFA]">{service.code}</span>
                </div>

                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {service.audiences.map((aud) => (
                    <span
                      key={aud}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-mono-tech bg-[#080810] border border-[rgba(255,255,255,0.12)] text-[#F8FAFC]"
                    >
                      {aud}
                    </span>
                  ))}
                </div>

                <ul className="space-y-2 pt-2">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-2 text-xs sm:text-sm text-[#E4E4E7]">
                      <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[rgba(255,255,255,0.1)]">
                <button
                  type="button"
                  onClick={scrollToDemos}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#06B6D4] hover:text-[#A78BFA] transition-colors cursor-pointer"
                >
                  <span>Explore Demos</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
