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
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-t border-[rgba(148,163,184,0.12)]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Info & Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <SectionHeading
            eyebrow="Contact"
            title={profile.contact.heading}
            subtitle={profile.contact.description}
          />

          <div className="surface-card rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-3 text-sm text-[#94A3B8]">
              <MapPin className="w-4 h-4 text-[#22D3EE] shrink-0" />
              <span>{profile.location}</span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={`mailto:${profile.social.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#22D3EE]/12 border border-[#22D3EE]/35 text-[#22D3EE] hover:bg-[#22D3EE]/20 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Email Contact</span>
              </a>

              {profile.social.isPlaceholder ? (
                <>
                  <button
                    type="button"
                    onClick={() => onPlaceholderLinkClick('LinkedIn profile URL')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border border-[rgba(148,163,184,0.18)] bg-[#080B12] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onPlaceholderLinkClick('GitHub profile URL')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border border-[rgba(148,163,184,0.18)] bg-[#080B12] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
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
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border border-[rgba(148,163,184,0.18)] bg-[#080B12] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={profile.social.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border border-[rgba(148,163,184,0.18)] bg-[#080B12] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                </>
              )}
            </div>

            <p className="text-xs font-mono-tech text-[#94A3B8] pt-3 border-t border-[rgba(148,163,184,0.12)]">
              Email: {profile.social.email}
            </p>
          </div>
        </div>

        {/* Right: Validated Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
};
