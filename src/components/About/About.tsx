import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Layers, Server, Terminal } from 'lucide-react';
import { personalInfo } from '../../data/personal';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SectionHeading } from '../UI/SectionHeading';
import { SpotlightCard } from '../UI/SpotlightCard';

const FLOATING_TECH_LABELS = [
  { label: 'C#', accent: 'border-[#2563EB]/45 text-[#60A5FA]' },
  { label: '.NET', accent: 'border-[#06B6D4]/45 text-[#06B6D4]' },
  { label: 'SQL & MySQL', accent: 'border-[#60A5FA]/40 text-[#93C5FD]' },
  { label: 'React.js', accent: 'border-[#06B6D4]/40 text-[#67E8F9]' },
  { label: 'Node.js', accent: 'border-[#8B5CF6]/40 text-[#C4B5FD]' },
  { label: 'MongoDB', accent: 'border-[#2563EB]/40 text-[#60A5FA]' }
];

export const About: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section id="about" className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="About Me"
          title="THE DEVELOPER"
          highlight="BEHIND THE CODE"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Editorial introduction, career interests, technical background */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-4 text-base sm:text-lg text-[#A6B4C8] leading-relaxed">
              {personalInfo.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={index === 0 ? 'text-[#F8FAFC] font-medium text-lg sm:text-xl' : ''}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Career Positioning Chips */}
            <div className="pt-2">
              <p className="text-xs font-mono-code uppercase tracking-wider text-[#06B6D4] mb-3">
                Core Engineering Focus
              </p>
              <div className="flex flex-wrap gap-2.5">
                {personalInfo.positioningTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-[#101A2B]/90 border border-[#60A5FA]/20 text-[#F8FAFC]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Domain Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <SpotlightCard className="p-4">
                <Code2 className="w-5 h-5 text-[#60A5FA] mb-2.5" />
                <h3 className="text-sm font-semibold text-[#F8FAFC]">C# &amp; .NET Systems</h3>
                <p className="text-xs text-[#A6B4C8] mt-1 leading-relaxed">
                  Structured application design and object-oriented engineering.
                </p>
              </SpotlightCard>

              <SpotlightCard className="p-4">
                <Layers className="w-5 h-5 text-[#06B6D4] mb-2.5" />
                <h3 className="text-sm font-semibold text-[#F8FAFC]">Full Stack Web</h3>
                <p className="text-xs text-[#A6B4C8] mt-1 leading-relaxed">
                  Practical browser interfaces paired with server-side workflows.
                </p>
              </SpotlightCard>

              <SpotlightCard className="p-4">
                <Database className="w-5 h-5 text-[#8B5CF6] mb-2.5" />
                <h3 className="text-sm font-semibold text-[#F8FAFC]">Data &amp; Backend</h3>
                <p className="text-xs text-[#A6B4C8] mt-1 leading-relaxed">
                  Relational SQL, MySQL, and document-oriented MongoDB modeling.
                </p>
              </SpotlightCard>
            </div>
          </motion.div>

          {/* RIGHT: Profile visual area + abstract programming illustration + floating tech labels */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl studio-glass-strong border border-[#60A5FA]/25 p-6 sm:p-8 overflow-hidden shadow-[0_24px_60px_rgba(2,6,23,0.65)]">
              <div
                aria-hidden="true"
                className="absolute -top-24 -right-24 w-56 h-56 rounded-full bg-[#2563EB]/20 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-24 -left-24 w-56 h-56 rounded-full bg-[#06B6D4]/15 blur-3xl"
              />

              {/* Profile Photograph or Engineered Monogram Visual */}
              <div className="relative z-10 flex flex-col items-center text-center">
                {personalInfo.profileImageUrl ? (
                  <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-2xl overflow-hidden border-2 border-[#60A5FA]/40 shadow-[0_0_35px_rgba(37,99,235,0.3)] mb-6">
                    <img
                      src={personalInfo.profileImageUrl}
                      alt={personalInfo.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-3xl bg-[#080D18]/90 border border-[#60A5FA]/30 flex items-center justify-center mb-6 shadow-inner">
                    {/* Abstract SVG architecture ring */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 180 180"
                      className="absolute inset-0 w-full h-full opacity-60"
                      fill="none"
                    >
                      <circle
                        cx="90"
                        cy="90"
                        r="72"
                        stroke="#2563EB"
                        strokeWidth="1"
                        strokeDasharray="6 6"
                      />
                      <circle
                        cx="90"
                        cy="90"
                        r="54"
                        stroke="#06B6D4"
                        strokeWidth="1"
                        strokeOpacity="0.6"
                      />
                      <path d="M90 12 V28 M90 152 V168 M12 90 H28 M152 90 H168" stroke="#60A5FA" strokeWidth="1.5" />
                    </svg>

                    <div className="relative flex flex-col items-center">
                      <span className="font-display text-4xl font-bold tracking-tight text-gradient-studio">
                        SL
                      </span>
                      <span className="mt-1 px-2.5 py-0.5 rounded-full bg-[#2563EB]/20 border border-[#2563EB]/40 text-[10px] font-mono-code text-[#60A5FA]">
                        .NET ENGINEER
                      </span>
                    </div>
                  </div>
                )}

                <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                  {personalInfo.name}
                </h3>
                <p className="text-sm text-[#06B6D4] font-medium mt-1">
                  {personalInfo.title}
                </p>

                {/* Abstract Architecture Preview Strip */}
                <div className="w-full mt-6 p-3.5 rounded-2xl bg-[#080D18]/80 border border-[#60A5FA]/15 text-left font-mono-code text-[11px] text-[#A6B4C8] space-y-1.5">
                  <div className="flex items-center justify-between text-[#60A5FA]">
                    <span className="inline-flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5" />
                      <span>DeveloperProfile.cs</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#06B6D4]">
                      <Server className="w-3 h-3" />
                      Active
                    </span>
                  </div>
                  <p className="text-[#E2E8F0]">Degree: B.Tech CSE · Dr. M.G.R. Educational &amp; Research Institute</p>
                  <p className="text-[#A6B4C8]">Focus: C#, .NET, Web Applications &amp; Databases</p>
                </div>

                {/* Floating Technology Labels */}
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {FLOATING_TECH_LABELS.map((item) => (
                    <span
                      key={item.label}
                      className={`px-3 py-1 rounded-full text-xs font-mono-code bg-[#080D18]/85 border ${item.accent}`}
                    >
                      {item.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
