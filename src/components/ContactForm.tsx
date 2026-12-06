import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from 'lucide-react';
import { profile } from '../data/profile';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const ContactForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'mailto' | 'sent' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter your name (at least 2 characters).';
    if (!EMAIL_REGEX.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (subject.trim().length < 3) next.subject = 'Please enter a subject (at least 3 characters).';
    if (message.trim().length < 10)
      next.message = 'Please enter a message of at least 10 characters.';
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setFeedback('Please fix the highlighted fields above.');
      return;
    }

    setStatus('submitting');
    setFeedback(null);

    if (profile.contact.formEndpoint) {
      try {
        const res = await fetch(profile.contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim(),
            message: message.trim()
          })
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus('sent');
        setFeedback('Your message has been delivered via the configured contact endpoint.');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        return;
      } catch {
        setStatus('error');
        setFeedback('Unable to reach the configured form endpoint. You can use the direct email option instead.');
        return;
      }
    }

    // Honest mailto fallback when no backend endpoint is configured
    const mailtoHref = `mailto:${encodeURIComponent(profile.social.email)}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    )}`;
    window.location.href = mailtoHref;
    setStatus('mailto');
    setFeedback(
      `No server backend is configured in this demo — opening your default email app addressed to ${profile.social.email}.`
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="surface-card rounded-2xl p-6 sm:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-mono-tech uppercase tracking-wider text-[#94A3B8] mb-2"
          >
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[rgba(148,163,184,0.18)] focus:border-[#22D3EE] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/50"
          />
          {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-mono-tech uppercase tracking-wider text-[#94A3B8] mb-2"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[rgba(148,163,184,0.18)] focus:border-[#22D3EE] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/50"
          />
          {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-xs font-mono-tech uppercase tracking-wider text-[#94A3B8] mb-2"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Python / GenAI Collaboration"
          className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[rgba(148,163,184,0.18)] focus:border-[#22D3EE] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/50"
        />
        {errors.subject && <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-mono-tech uppercase tracking-wider text-[#94A3B8] mb-2"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about the role, project scope, or automation goal..."
          className="w-full px-4 py-3 rounded-xl bg-[#080B12] border border-[rgba(148,163,184,0.18)] focus:border-[#22D3EE] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/50 resize-y"
        />
        {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>}
      </div>

      {feedback && (
        <div
          role="status"
          className={`flex items-start gap-2.5 p-3.5 rounded-xl text-xs sm:text-sm border ${
            status === 'sent'
              ? 'bg-emerald-500/10 border-emerald-400/35 text-emerald-200'
              : status === 'mailto'
                ? 'bg-[#22D3EE]/10 border-[#22D3EE]/35 text-[#A5F3FC]'
                : 'bg-rose-500/10 border-rose-400/35 text-rose-200'
          }`}
        >
          {status === 'sent' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          ) : status === 'mailto' ? (
            <Mail className="w-4 h-4 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          )}
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#22D3EE] to-[#3B82F6] text-[#080B12] hover:brightness-110 transition-all cursor-pointer disabled:opacity-60"
      >
        {status === 'submitting' ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Send className="w-4 h-4" />
        )}
        <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
      </button>
    </form>
  );
};
