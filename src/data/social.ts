import type { ContactConfig, SocialLinkConfig } from '../types';

/**
 * Centralized external links configuration.
 * Keep unverified URLs as `null` until actual profile URLs and email are confirmed.
 */
export const socialLinks: SocialLinkConfig[] = [
  {
    id: 'github',
    label: 'GitHub',
    url: null,
    displayValue: null,
    placeholderHint: 'Configure your verified GitHub URL in src/data/social.ts'
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: null,
    displayValue: null,
    placeholderHint: 'Configure your verified LinkedIn URL in src/data/social.ts'
  },
  {
    id: 'email',
    label: 'Email',
    url: null,
    displayValue: null,
    placeholderHint: 'Configure your verified professional email in src/data/social.ts'
  }
];

export const contactConfig: ContactConfig = {
  heading: "LET'S BUILD SOMETHING MEANINGFUL.",
  description:
    "Interested in software development, application engineering, or building practical digital solutions? Let's connect.",
  // Configure verified professional email and optional form endpoint (e.g., Formspree / custom API)
  recipientEmail: null,
  formEndpoint: null,
  configurationNotice:
    'Direct email delivery endpoint is not configured yet. Configure recipientEmail or formEndpoint in src/data/social.ts before deployment.'
};
