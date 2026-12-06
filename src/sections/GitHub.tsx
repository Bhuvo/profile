import React from 'react';
import { motion } from 'framer-motion';
import { Code2, ExternalLink, FolderGit2, GitCommit } from 'lucide-react';
import { GithubIcon } from '../components/Icons';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const LEVEL_COLOR: Record<number, string> = {
  0: 'bg-[#12152A] border-[rgba(139,92,246,0.15)]',
  1: 'bg-[#8B5CF6]/25 border-[#8B5CF6]/30',
  2: 'bg-[#8B5CF6]/50 border-[#8B5CF6]/50',
  3: 'bg-[#06B6D4]/60 border-[#06B6D4]/55',
  4: 'bg-[#06B6D4] border-[#06B6D4]'
};

interface GitHubProps {
  onPlaceholderLinkClick: (label: string) => void;
}

export const GitHub: React.FC<GitHubProps> = ({ onPlaceholderLinkClick }) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="github"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#0C1020]/65 border-t border-[rgba(139,92,246,0.14)]"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="GitHub & Activity"
            title="Developer Activity Dashboard"
            subtitle={profile.githubActivity.subtitle}
          />

          <div className="mb-4 md:mb-12">
            {profile.social.isPlaceholder ? (
              <button
                type="button"
                onClick={() =>
                  onPlaceholderLinkClick(`GitHub profile (@${profile.social.githubUsername})`)
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono-tech font-semibold border border-[rgba(139,92,246,0.28)] bg-[#12152A] text-[#F8FAFC] hover:border-[#06B6D4]/55 transition-colors cursor-pointer"
              >
                <GithubIcon className="w-4 h-4 text-[#C4B5FD]" />
                <span>@{profile.social.githubUsername}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#94A3B8]" />
              </button>
            ) : (
              <a
                href={profile.social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono-tech font-semibold border border-[rgba(139,92,246,0.28)] bg-[#12152A] text-[#F8FAFC] hover:border-[#06B6D4]/55 transition-colors"
              >
                <GithubIcon className="w-4 h-4 text-[#C4B5FD]" />
                <span>@{profile.social.githubUsername}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#94A3B8]" />
              </a>
            )}
          </div>
        </div>

        {/* Profile + Contribution Heatmap */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 ai-glass rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-[#070710] border border-[#8B5CF6]/35">
                <Code2 className="w-5 h-5 text-[#06B6D4]" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#F8FAFC]">{profile.name}</p>
                <p className="text-xs font-mono-tech text-[#06B6D4]">
                  @{profile.social.githubUsername}
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-[rgba(139,92,246,0.16)]">
              <p className="text-[11px] font-mono-tech uppercase tracking-wider text-[#94A3B8]">
                Language Distribution
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.githubActivity.languageDistribution.map((lang) => (
                  <span
                    key={lang.name}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono-tech bg-[#070710] border border-[rgba(139,92,246,0.2)] text-[#F8FAFC]"
                  >
                    {lang.name} · <span className="text-[#C4B5FD]">{lang.shareLabel}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 ai-glass rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono-tech text-[#06B6D4]">
                <GitCommit className="w-4 h-4" />
                <span>Sample Contribution Graph</span>
              </div>
              <span className="text-xs font-mono-tech text-[#94A3B8]">
                {profile.githubActivity.sampleNotice}
              </span>
            </div>

            <div className="overflow-x-auto pb-1">
              <div className="inline-flex gap-1.5 min-w-max">
                {profile.githubActivity.contributionMatrix.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1.5">
                    {week.map((level, dIdx) => (
                      <span
                        key={`${wIdx}-${dIdx}`}
                        title={`Sample activity level ${level}`}
                        className={`w-3.5 h-3.5 rounded-[4px] border ${
                          LEVEL_COLOR[level] ?? LEVEL_COLOR[0]
                        }`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Repository Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {profile.githubActivity.repositories.map((repo, idx) => (
            <motion.div
              key={repo.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="ai-glass ai-card-hover rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 text-[#F8FAFC] font-mono-tech text-sm font-semibold">
                    <FolderGit2 className="w-4 h-4 text-[#06B6D4]" />
                    <span>{repo.name}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono-tech bg-[#070710] border border-[rgba(139,92,246,0.22)] text-[#94A3B8]">
                    Sample Repo
                  </span>
                </div>
                <p className="text-sm text-[#94A3B8] leading-relaxed">{repo.description}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-[rgba(139,92,246,0.16)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#06B6D4]">
                    <span className="w-2 h-2 rounded-full bg-[#06B6D4]" />
                    {repo.language}
                  </span>
                  {repo.topics.map((topic) => (
                    <span
                      key={topic}
                      className="px-2 py-0.5 rounded-md text-[11px] font-mono-tech bg-[#070710] text-[#94A3B8]"
                    >
                      #{topic}
                    </span>
                  ))}
                </div>

                {profile.social.isPlaceholder ? (
                  <button
                    type="button"
                    onClick={() => onPlaceholderLinkClick(`Repository placeholder (${repo.name})`)}
                    className="text-xs font-mono-tech text-[#94A3B8] hover:text-[#06B6D4] transition-colors cursor-pointer"
                  >
                    Configure URL -&gt;
                  </button>
                ) : (
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono-tech text-[#06B6D4] hover:underline"
                  >
                    Open Repo -&gt;
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
