export interface PricingPackage {
  id: 'starter' | 'pro';
  code: string;
  name: string;
  price: string;
  priceNote: string;
  description: string;
  features: string[];
  ctaLabel: string;
  isFeatured?: boolean;
}

export const pricingPackages: PricingPackage[] = [
  {
    id: 'starter',
    code: 'PACKAGE 01',
    name: 'STARTER PORTFOLIO',
    price: '₹499',
    priceNote: 'Starting package · One-time build',
    description: 'An affordable professional portfolio for developers getting started.',
    features: [
      'One-page portfolio website',
      'Responsive mobile and desktop design',
      'Professional introduction',
      'Technical skills section',
      'Project showcase',
      'Contact information',
      'Social profile links',
      'Basic SEO metadata',
      'Source code handover',
      'One deployment handover'
    ],
    ctaLabel: 'Get Starter Portfolio',
    isFeatured: true
  },
  {
    id: 'pro',
    code: 'PACKAGE 02',
    name: 'PRO PORTFOLIO',
    price: 'Custom Quote',
    priceNote: 'Tailored scope & timeline',
    description: 'For developers who need a more advanced personal brand experience.',
    features: [
      'Premium custom design',
      'Advanced project showcase',
      'Detailed experience section',
      'Advanced animations',
      'Additional custom sections',
      'Enhanced SEO setup',
      'Extended customization',
      'Deployment handover',
      'Source code handover'
    ],
    ctaLabel: 'Request Custom Quote'
  }
];

export const pricingScopeNotes: string[] = [
  '₹499 covers the defined Starter Portfolio one-page scope; additional features, custom pages, or third-party integrations are quoted separately.',
  'Domain registration, paid hosting plans, and third-party subscriptions (if required) are separate unless explicitly agreed.',
  'Included revisions cover content and layout adjustments within the agreed package scope before final handover.'
];
