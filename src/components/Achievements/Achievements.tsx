import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, BadgeCheck, Calendar, FileCheck2, Medal, Trophy } from 'lucide-react';
import { achievementEntries, journeyHighlights } from '../../data/achievements';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import type { AchievementEntry } from '../../types';
import { SectionHeading } from '../UI/SectionHeading';
import { SpotlightCard } from '../UI/SpotlightCard';

const AnimatedMetricValue: React.FC<{ value: number; suffix: string }> = ({
  value,
  suffix
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReducedMotion = usePrefersReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;

    const durationMs = 950;
    const startTime = performance.now();
    let frameId = 0;

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, prefersReducedMotion, value]);

  const renderedValue = prefersReducedMotion ? value : displayValue;

  return (
    <span ref={ref}>
      {renderedValue}
      {suffix}
    </span>
  );
};

export const Achievements: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const getCategoryIcon = (category: AchievementEntry['category']) => {
    switch (category) {
      case 'Award':
        return <Award className="w-5 h-5 text-[#06B6D4]" />;
      case 'Certificate':
        return <FileCheck2 className="w-5 h-5 text-[#60A5FA]" />;
      case 'Diploma':
        return <BadgeCheck className="w-5 h-5 text-[#8B5CF6]" />;
      case 'Merit':
        return <Medal className="w-5 h-5 text-[#60A5FA]" />;
      case 'Competition':
        return <Trophy className="w-5 h-5 text-[#06B6D4]" />;
    }
  };

  return (
    <section id="achievements" className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Awards & Achievements */}
        <div>
          <SectionHeading
            eyebrow="Awards & Honours"
            title="RECOGNITION &"
            highlight="ACHIEVEMENTS"
            subtitle="Documented awards, certifications, merit recognitions, and competitive accomplishments."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {achievementEntries.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <SpotlightCard className="p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="p-2.5 rounded-xl bg-[#080D18]/85 border border-[#60A5FA]/20">
                        {getCategoryIcon(item.category)}
                      </div>
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono-code bg-[#2563EB]/15 border border-[#2563EB]/35 text-[#60A5FA]">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#F8FAFC] leading-snug">
                      {item.title}
                    </h3>
                    {item.organization && (
                      <p className="mt-1 text-xs font-mono-code text-[#06B6D4]">
                        {item.organization}
                      </p>
                    )}

                    <p className="mt-3 text-sm text-[#A6B4C8] leading-relaxed">{item.summary}</p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-[#60A5FA]/15 flex items-center gap-2 text-xs font-mono-code text-[#A6B4C8]">
                    <Calendar className="w-3.5 h-3.5 text-[#60A5FA]" />
                    <span>{item.dateOrPeriod}</span>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Professional Highlights — Verified Metrics Only */}
        <div className="rounded-3xl studio-glass-strong border border-[#60A5FA]/25 p-6 sm:p-10">
          <SectionHeading
            eyebrow="Verified Highlights"
            title="THE JOURNEY"
            highlight="SO FAR"
            subtitle="Verified academic percentages and documented recognition entries."
            centered
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {journeyHighlights.map((metric, idx) => (
              <motion.div
                key={metric.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-2xl bg-[#080D18]/80 border border-[#60A5FA]/20 p-6 text-center"
              >
                <p className="font-display text-4xl sm:text-5xl font-bold text-gradient-dotnet">
                  <AnimatedMetricValue value={metric.value} suffix={metric.suffix} />
                </p>
                <h3 className="mt-3 text-sm font-semibold text-[#F8FAFC]">{metric.label}</h3>
                <p className="mt-1.5 text-xs text-[#A6B4C8] leading-relaxed">{metric.context}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
