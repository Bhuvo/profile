import React, { useState } from 'react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Copy, Loader2, Mail, Send } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { InstagramIcon, WhatsAppIcon } from './Icons';

const ROLE_OPTIONS = [
  'Python Developer',
  'Flutter Developer',
  'AI / GenAI Engineer',
  'Full Stack Developer',
  'Java Developer',
  'C# Developer',
  'Other'
];

const DEMO_OPTIONS = [
  'Python Demo',
  'Flutter Demo',
  'AI Engineer Demo',
  'Custom Portfolio'
];

interface FormErrors {
  fullName?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const ContactForm: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState(ROLE_OPTIONS[0]);
  const [selectedPortfolio, setSelectedPortfolio] = useState(DEMO_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'prepared' | 'sent' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please share a brief note about your portfolio request (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setFeedback('Please resolve the highlighted fields before continuing.');
      return;
    }

    const inquiryText = `Hi DevFolio Studio! I'm ${fullName.trim()} (${email.trim()}).\nRole: ${role}\nInterested in: ${selectedPortfolio}\nDetails: ${message.trim()}`;

    if (siteConfig.formEndpoint) {
      setStatus('submitting');
      setFeedback(null);
      try {
        const res = await fetch(siteConfig.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            fullName: fullName.trim(),
            email: email.trim(),
            role,
            selectedPortfolio,
            message: message.trim()
          })
        });
        if (!res.ok) throw new Error('Form endpoint failed');
        setStatus('sent');
        setFeedback('Your inquiry has been submitted. We will follow up shortly.');
        setFullName('');
        setEmail('');
        setMessage('');
        return;
      } catch {
        setStatus('error');
        setFeedback('Unable to submit to the configured endpoint. Use Instagram DM below.');
        return;
      }
    }

    // No backend configured: prepare a prefilled DM / email inquiry honestly
    setPreparedSummary(inquiryText);
    try {
      await navigator.clipboard.writeText(inquiryText);
      setCopied(true);
    } catch {
      setCopied(false);
    }

    setStatus('prepared');
    setFeedback(
      'Your order inquiry is formatted below (no server storage is active). Send it directly via Instagram DM!'
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="studio-card rounded-3xl p-6 sm:p-8 space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[rgba(255,255,255,0.1)]">
        <div>
          <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
            Order Request Form
          </h3>
          <p className="text-xs text-[#A1A1AA] mt-0.5">
            Prepare your details and send directly via {siteConfig.instagramHandle}
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-lg bg-[#10101C] border border-[rgba(255,255,255,0.12)] text-[11px] font-mono-tech text-[#06B6D4]">
          From {siteConfig.startingPrice}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="order-fullname"
            className="block text-xs font-mono-tech uppercase tracking-wider text-[#A1A1AA] mb-2"
          >
            Full Name
          </label>
          <input
            id="order-fullname"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-4 py-3 rounded-xl bg-[#080810] border border-[rgba(255,255,255,0.14)] focus:border-[#8B5CF6] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA]/50"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-rose-400" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="order-email"
            className="block text-xs font-mono-tech uppercase tracking-wider text-[#A1A1AA] mb-2"
          >
            Email
          </label>
          <input
            id="order-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl bg-[#080810] border border-[rgba(255,255,255,0.14)] focus:border-[#8B5CF6] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA]/50"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-rose-400" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="order-role"
            className="block text-xs font-mono-tech uppercase tracking-wider text-[#A1A1AA] mb-2"
          >
            Developer Role
          </label>
          <select
            id="order-role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#080810] border border-[rgba(255,255,255,0.14)] focus:border-[#8B5CF6] focus:outline-none text-sm text-[#F8FAFC]"
          >
            {ROLE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="order-portfolio"
            className="block text-xs font-mono-tech uppercase tracking-wider text-[#A1A1AA] mb-2"
          >
            Selected Portfolio
          </label>
          <select
            id="order-portfolio"
            value={selectedPortfolio}
            onChange={(e) => setSelectedPortfolio(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#080810] border border-[rgba(255,255,255,0.14)] focus:border-[#8B5CF6] focus:outline-none text-sm text-[#F8FAFC]"
          >
            {DEMO_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="order-message"
          className="block text-xs font-mono-tech uppercase tracking-wider text-[#A1A1AA] mb-2"
        >
          Message
        </label>
        <textarea
          id="order-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your skills, preferred demo style, or any custom requirements..."
          className="w-full px-4 py-3 rounded-xl bg-[#080810] border border-[rgba(255,255,255,0.14)] focus:border-[#8B5CF6] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA]/50 resize-y"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-rose-400" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      {feedback && (
        <div
          role="status"
          className={`flex items-start gap-2.5 p-3.5 rounded-xl text-xs sm:text-sm border ${
            status === 'sent'
              ? 'bg-emerald-500/10 border-emerald-400/35 text-emerald-200'
              : status === 'prepared'
                ? 'bg-[#8B5CF6]/15 border-[#8B5CF6]/40 text-[#E4E4E7]'
                : 'bg-rose-500/10 border-rose-400/35 text-rose-200'
          }`}
        >
          {status === 'error' ? (
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
          )}
          <span>{feedback}</span>
        </div>
      )}

      {preparedSummary && (
        <div className="rounded-2xl bg-[#080810] border border-[rgba(255,255,255,0.14)] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono-tech text-[#06B6D4]">
              {copied ? 'Copied to clipboard — ready to paste!' : 'Ready-to-send inquiry'}
            </span>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(preparedSummary);
                  setCopied(true);
                } catch {
                  setCopied(false);
                }
              }}
              className="inline-flex items-center gap-1 text-[11px] font-mono-tech text-[#A78BFA] hover:text-[#F8FAFC] cursor-pointer"
            >
              <Copy className="w-3 h-3" />
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <pre className="text-xs font-mono-tech text-[#A1A1AA] whitespace-pre-wrap leading-relaxed">
            {preparedSummary}
          </pre>

          <div className="flex flex-wrap gap-2 pt-1">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>Send via Instagram DM</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {siteConfig.whatsappNumber && (
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                  preparedSummary
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#151526] border border-[rgba(255,255,255,0.16)] text-[#F8FAFC]"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#06B6D4]" />
                <span>Send via WhatsApp</span>
              </a>
            )}

            {siteConfig.businessEmail && (
              <a
                href={`mailto:${encodeURIComponent(
                  siteConfig.businessEmail
                )}?subject=${encodeURIComponent(
                  `DevFolio Studio Inquiry — ${selectedPortfolio}`
                )}&body=${encodeURIComponent(preparedSummary)}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#151526] border border-[rgba(255,255,255,0.16)] text-[#F8FAFC]"
              >
                <Mail className="w-3.5 h-3.5 text-[#A78BFA]" />
                <span>Send via Email</span>
              </a>
            )}
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white shadow-[0_12px_30px_rgba(139,92,246,0.3)] hover:brightness-110 transition-all cursor-pointer disabled:opacity-60"
      >
        {status === 'submitting' ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Send className="w-4 h-4" />
        )}
        <span>
          {status === 'submitting' ? 'Submitting...' : 'Prepare Portfolio Inquiry'}
        </span>
      </button>
    </form>
  );
};
