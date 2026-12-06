import React from 'react';
import { Mail, MapPin } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { GithubIcon, LinkedinIcon } from '../components/Icons';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

interface ContactProps {
  onPlaceholderLinkClick: (label: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ onPlaceholderLinkClick }) => {
  return (
    <section
      id="contact"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#0C1020]/65 border-t border-[rgba(139,92,246,0.14)]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <SectionHeading
            eyebrow="Contact"
            title={profile.contact.heading}
            subtitle={profile.contact.description}
          />

          <div className="ai-glass rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-3 text-sm text-[#94A3B8]">
              <MapPin className="w-4 h-4 text-[#06B6D4] shrink-0" />
              <span>{profile.location}</span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={`mailto:${profile.social.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-[#C4B5FD] hover:bg-[#8B5CF6]/28 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Email Contact</span>
              </a>

              {profile.social.isPlaceholder ? (
                <>
                  <button
                    type="button"
                    onClick={() => onPlaceholderLinkClick('LinkedIn profile URL')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border border-[rgba(139,92,246,0.22)] bg-[#070710] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onPlaceholderLinkClick('GitHub profile URL')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border border-[rgba(139,92,246,0.22)] bg-[#070710] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </button>
                </>
              ) : (
                <>
                  <a
                    href={profile.social.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border border-[rgba(139,92,246,0.22)] bg-[#070710] text-[#94A3B8] hover:text-[#F8FAFC]"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={profile.social.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border border-[rgba(139,92,246,0.22)] bg-[#070710] text-[#94A3B8] hover:text-[#F8FAFC]"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                </>
              )}
            </div>

            <p className="text-xs font-mono-tech text-[#94A3B8] pt-3 border-t border-[rgba(139,92,246,0.16)]">
              Email: {profile.social.email}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
};
