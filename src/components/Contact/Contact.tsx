import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileText,
  Loader2,
  Mail,
  Send,
  ShieldCheck
} from 'lucide-react';
import { personalInfo } from '../../data/personal';
import { contactConfig } from '../../data/social';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import type { ResumeStatus } from '../../hooks/useResumeDownload';
import type { SocialLinkConfig } from '../../types';
import { validateContactForm, type ContactValidationErrors } from '../../utils/validators';
import { SectionHeading } from '../UI/SectionHeading';
import { SocialActionButtons } from '../UI/SocialActionButtons';
import { SpotlightCard } from '../UI/SpotlightCard';

interface ContactProps {
  resumeStatus: ResumeStatus;
  resumeMessage: string | null;
  onDownloadResume: () => void;
  onUnconfiguredSocial: (item: SocialLinkConfig) => void;
}

export const Contact: React.FC<ContactProps> = ({
  resumeStatus,
  resumeMessage,
  onDownloadResume,
  onUnconfiguredSocial
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot spam trap
  const [lastSubmitAt, setLastSubmitAt] = useState<number>(0);

  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Silent drop for automated honeypot bots
    if (website.trim().length > 0) {
      setSubmitState('success');
      setStatusFeedback('Thank you for reaching out.');
      return;
    }

    // Simple client-side rate-limit guard (10s cooldown)
    const now = Date.now();
    if (now - lastSubmitAt < 10_000) {
      setSubmitState('error');
      setStatusFeedback('Please wait a few seconds before sending another message.');
      return;
    }

    const validationErrors = validateContactForm({ name, email, subject, message });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmitState('error');
      setStatusFeedback('Please resolve the highlighted fields before submitting.');
      return;
    }

    setSubmitState('submitting');
    setStatusFeedback(null);

    try {
      if (contactConfig.formEndpoint) {
        const response = await fetch(contactConfig.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim(),
            message: message.trim()
          })
        });

        if (!response.ok) {
          throw new Error('Submission request failed');
        }

        setLastSubmitAt(Date.now());
        setSubmitState('success');
        setStatusFeedback('Your message has been delivered successfully.');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        return;
      }

      if (contactConfig.recipientEmail) {
        const mailtoUrl = `mailto:${encodeURIComponent(contactConfig.recipientEmail)}?subject=${encodeURIComponent(
          subject.trim()
        )}&body=${encodeURIComponent(`From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`)}`;
        window.location.href = mailtoUrl;
        setLastSubmitAt(Date.now());
        setSubmitState('success');
        setStatusFeedback('Opening your email client to send the message.');
        return;
      }

      // Neither formEndpoint nor recipientEmail is configured yet
      setSubmitState('error');
      setStatusFeedback(contactConfig.configurationNotice);
    } catch {
      setSubmitState('error');
      setStatusFeedback(
        'Unable to send message right now. Please try again later or verify the contact endpoint configuration.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#101A2B]/40 border-t border-[#60A5FA]/10"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Resume Download Showcase */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl studio-glass-strong border border-[#06B6D4]/30 p-6 sm:p-10 shadow-[0_20px_50px_rgba(2,6,23,0.65)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-[#06B6D4]">
                <FileText className="w-4 h-4" />
                <span>Curriculum Vitae</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                Ready for C# &amp; .NET Engineering Opportunities
              </h2>
              <p className="text-sm sm:text-base text-[#A6B4C8] leading-relaxed">
                Download {personalInfo.name}&apos;s resume PDF directly from{' '}
                <code className="px-1.5 py-0.5 rounded bg-[#080D18] text-[#60A5FA] font-mono-code text-xs">
                  {personalInfo.resumePath}
                </code>
                . Replacing the PDF requires no component changes.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onDownloadResume}
                disabled={resumeStatus === 'checking'}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold tracking-wide bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-[0_10px_28px_rgba(37,99,235,0.4)] hover:brightness-110 transition-all cursor-pointer disabled:opacity-60"
              >
                {resumeStatus === 'checking' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Download className="w-4 h-4" />
                )}
                <span>DOWNLOAD MY RESUME</span>
              </button>

              {resumeMessage && (
                <p
                  className={`text-xs font-mono-code max-w-md lg:text-right ${
                    resumeStatus === 'missing' ? 'text-amber-300' : 'text-[#06B6D4]'
                  }`}
                >
                  {resumeMessage}
                </p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <SectionHeading
              eyebrow="Get In Touch"
              title="LET'S BUILD"
              highlight="SOMETHING MEANINGFUL."
              subtitle={contactConfig.description}
            />

            <SpotlightCard className="p-6 space-y-5">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#2563EB]/15 border border-[#2563EB]/35">
                  <Mail className="w-5 h-5 text-[#60A5FA]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#F8FAFC]">Professional Channels</h3>
                  <p className="text-xs text-[#A6B4C8] mt-1 leading-relaxed">
                    {contactConfig.recipientEmail
                      ? `Direct email: ${contactConfig.recipientEmail}`
                      : 'Professional email & social URLs are managed centrally in src/data/social.ts.'}
                  </p>
                </div>
              </div>

              <SocialActionButtons includeEmail onUnconfiguredClick={onUnconfiguredSocial} />

              <div className="pt-4 border-t border-[#60A5FA]/15 flex items-center gap-2 text-xs text-[#A6B4C8]">
                <ShieldCheck className="w-4 h-4 text-[#06B6D4] shrink-0" />
                <span>Private phone &amp; residential details are protected from public exposure.</span>
              </div>
            </SpotlightCard>
          </div>

          <div className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono-code uppercase tracking-wider text-[#A6B4C8] mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-[#080D18]/85 border border-[#60A5FA]/20 focus:border-[#06B6D4] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#A6B4C8]/45"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-300">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono-code uppercase tracking-wider text-[#A6B4C8] mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#080D18]/85 border border-[#60A5FA]/20 focus:border-[#06B6D4] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#A6B4C8]/45"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-300">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono-code uppercase tracking-wider text-[#A6B4C8] mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="C# / .NET Developer Opportunity"
                    className="w-full px-4 py-3 rounded-xl bg-[#080D18]/85 border border-[#60A5FA]/20 focus:border-[#06B6D4] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#A6B4C8]/45"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono-code uppercase tracking-wider text-[#A6B4C8] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, project requirements, or interview scheduling..."
                    className="w-full px-4 py-3 rounded-xl bg-[#080D18]/85 border border-[#60A5FA]/20 focus:border-[#06B6D4] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#A6B4C8]/45 resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.message}</p>
                  )}
                </div>

                {statusFeedback && (
                  <div
                    role="status"
                    className={`flex items-start gap-2.5 p-3.5 rounded-xl text-xs sm:text-sm border ${
                      submitState === 'success'
                        ? 'bg-emerald-500/10 border-emerald-400/35 text-emerald-200'
                        : 'bg-amber-500/10 border-amber-400/35 text-amber-200'
                    }`}
                  >
                    {submitState === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <span>{statusFeedback}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-[0_10px_28px_rgba(37,99,235,0.35)] hover:brightness-110 transition-all cursor-pointer disabled:opacity-60"
                >
                  {submitState === 'submitting' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>
                    {submitState === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                </button>
              </form>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
