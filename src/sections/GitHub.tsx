import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2, GitCommit } from 'lucide-react';
import { GithubIcon } from '../components/Icons';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const LEVEL_COLOR: Record<number, string> = {
  0: 'bg-[#111827] border-[rgba(148,163,184,0.12)]',
  1: 'bg-[#22D3EE]/20 border-[#22D3EE]/25',
  2: 'bg-[#22D3EE]/40 border-[#22D3EE]/40',
  3: 'bg-[#3B82F6]/60 border-[#3B82F6]/50',
  4: 'bg-[#22D3EE] border-[#22D3EE]'
};

interface GitHubProps {
  onPlaceholderLinkClick: (label: string) => void;
}

export const GitHub: React.FC<GitHubProps> = ({ onPlaceholderLinkClick }) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="github"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#0D1320]/60 border-t border-[rgba(148,163,184,0.12)]"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Open Source & Code"
            title="GitHub & Development Activity"
            subtitle={profile.githubActivity.subtitle}
          />

          <div className="mb-4 md:mb-12">
            {profile.social.isPlaceholder ? (
              <button
                type="button"
                onClick={() =>
                  onPlaceholderLinkClick(`GitHub profile (@${profile.social.githubUsername})`)
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono-tech font-semibold border border-[rgba(148,163,184,0.2)] bg-[#111827] text-[#F8FAFC] hover:border-[#22D3EE]/50 transition-colors cursor-pointer"
              >
                <GithubIcon className="w-4 h-4 text-[#22D3EE]" />
                <span>@{profile.social.githubUsername}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#94A3B8]" />
              </button>
            ) : (
              <a
                href={profile.social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono-tech font-semibold border border-[rgba(148,163,184,0.2)] bg-[#111827] text-[#F8FAFC] hover:border-[#22D3EE]/50 transition-colors"
              >
                <GithubIcon className="w-4 h-4 text-[#22D3EE]" />
                <span>@{profile.social.githubUsername}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#94A3B8]" />
              </a>
            )}
          </div>
        </div>

        {/* Illustrative Contribution Grid */}
        <div className="surface-card rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-mono-tech text-[#22D3EE]">
              <GitCommit className="w-4 h-4" />
              <span>Illustrative Activity Visualization</span>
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

        {/* Repository Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {profile.githubActivity.repositories.map((repo, idx) => (
            <motion.div
              key={repo.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="surface-card surface-card-hover rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 text-[#F8FAFC] font-mono-tech text-sm font-semibold">
                    <FolderGit2 className="w-4 h-4 text-[#22D3EE]" />
                    <span>{repo.name}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono-tech bg-[#080B12] border border-[rgba(148,163,184,0.16)] text-[#94A3B8]">
                    Sample Repo
                  </span>
                </div>
                <p className="text-sm text-[#94A3B8] leading-relaxed">{repo.description}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-[rgba(148,163,184,0.12)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#22D3EE]">
                    <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
                    {repo.language}
                  </span>
                  {repo.topics.map((topic) => (
                    <span
                      key={topic}
                      className="px-2 py-0.5 rounded-md text-[11px] font-mono-tech bg-[#080B12] text-[#94A3B8]"
                    >
                      #{topic}
                    </span>
                  ))}
                </div>

                {profile.social.isPlaceholder ? (
                  <button
                    type="button"
                    onClick={() => onPlaceholderLinkClick(`Repository placeholder (${repo.name})`)}
                    className="text-xs font-mono-tech text-[#94A3B8] hover:text-[#22D3EE] transition-colors cursor-pointer"
                  >
                    Configure URL -&gt;
                  </button>
                ) : (
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono-tech text-[#22D3EE] hover:underline"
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
