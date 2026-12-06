import type { PortfolioDemoItem } from './demos';
import { faqItems, type FAQItem } from './faq';
import { pricingPackages, pricingScopeNotes, type PricingPackage } from './pricing';

export interface NavLinkItem {
  id: string;
  label: string;
}

export interface ValuePropCard {
  number: string;
  title: string;
  description: string;
  icon: 'badge' | 'folder' | 'target' | 'code';
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  description: string;
  audiences: string[];
  benefits: string[];
  icon: 'code' | 'sparkles' | 'sliders' | 'refresh';
}

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
  icon: 'terminal' | 'palette' | 'smartphone' | 'tag' | 'code' | 'rocket';
}

export interface SiteConfig {
  brandName: string;
  brandCategory: string;
  tagline: string;
  supportingStatement: string;
  positioning: string;
  startingPrice: string;
  instagramHandle: string;
  instagramUrl: string;
  // Configure a valid E.164 digits-only WhatsApp number (e.g., '919876543210') to enable WhatsApp CTA;
  // when null, the WhatsApp option remains hidden.
  whatsappNumber: string | null;
  // Configure a verified business email (e.g., 'hello@devfoliostudio.com') for mailto fallback;
  // when null, the inquiry form generates a ready-to-paste DM for Instagram.
  businessEmail: string | null;
  formEndpoint: string | null;
  navigation: NavLinkItem[];
  hero: {
    brandLabel: string;
    headlineLine1: string;
    headlineHighlight: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    pricingPill: string;
  };
  valueProposition: {
    heading: string;
    description: string;
    cards: ValuePropCard[];
  };
  services: {
    heading: string;
    subtitle: string;
    items: ServiceItem[];
  };
  demos: PortfolioDemoItem[];
  process: {
    heading: string;
    subtitle: string;
    steps: ProcessStepItem[];
  };
  pricing: {
    heading: string;
    supportingText: string;
    packages: PricingPackage[];
    scopeNotes: string[];
  };
  whyChooseUs: {
    heading: string;
    items: WhyChooseItem[];
  };
  faqs: FAQItem[];
  footerStatement: string;
}

export const siteConfig: SiteConfig = {
  brandName: 'DevFolio Studio',
  brandCategory: 'Developer Portfolio Design & Development Studio',
  tagline: 'Your Skills Deserve a Better Identity.',
  supportingStatement: 'We turn developer skills into professional digital identities.',
  positioning:
    'We help software developers, IT professionals, freshers, and freelancers showcase their skills, projects, and experience through professional portfolio websites.',
  startingPrice: '₹499',
  instagramHandle: '@devfolio.studio',
  instagramUrl: 'https://www.instagram.com/devfolio.studio/',
  whatsappNumber: null,
  businessEmail: null,
  formEndpoint: null,
  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'demos', label: 'Portfolio Demos' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'process', label: 'Process' },
    { id: 'faq', label: 'FAQ' }
  ],
  hero: {
    brandLabel: 'DEVFOLIO STUDIO',
    headlineLine1: 'Your Skills Deserve',
    headlineHighlight: 'A Digital Identity.',
    description:
      'We design and build stunning professional portfolio websites for developers, freshers, and IT professionals. Showcase your skills, projects, and experience with confidence.',
    primaryCta: 'Get Your Portfolio',
    secondaryCta: 'Explore Our Work',
    pricingPill: 'Professional portfolios starting at ₹499'
  },
  valueProposition: {
    heading: 'More Than Just a Website.',
    description: 'Your portfolio is your professional identity. Make every opportunity count.',
    cards: [
      {
        number: '01',
        title: 'Professional Identity',
        description: 'Present your technical skills, experience, and achievements professionally.',
        icon: 'badge'
      },
      {
        number: '02',
        title: 'Project Showcase',
        description: 'Display your real projects in an attractive and organized format.',
        icon: 'folder'
      },
      {
        number: '03',
        title: 'Recruiter Friendly',
        description: 'Make it easier for recruiters and clients to understand your capabilities.',
        icon: 'target'
      },
      {
        number: '04',
        title: 'Complete Ownership',
        description:
          'Receive your project source code and a deployment handover according to the selected package.',
        icon: 'code'
      }
    ]
  },
  services: {
    heading: 'What We Build.',
    subtitle:
      'Tailored developer portfolio websites engineered to present your technical stack, projects, and career story clearly.',
    items: [
      {
        id: 'srv-dev',
        code: 'SERVICE 01',
        title: 'Developer Portfolio Websites',
        description:
          'Clean, modern personal websites crafted for software engineers across web, mobile, and backend stacks.',
        audiences: [
          'Python Developers',
          'Flutter Developers',
          'Full Stack Developers',
          'Java Developers',
          'C# Developers',
          'React Developers',
          'Software Engineers'
        ],
        benefits: [
          'Role-aligned visual hierarchy',
          'Organized technical skills & project cards',
          'Responsive desktop & mobile layout'
        ],
        icon: 'code'
      },
      {
        id: 'srv-ai',
        code: 'SERVICE 02',
        title: 'AI / GenAI Developer Portfolios',
        description:
          'Specialized portfolio experiences designed to communicate LLM applications, RAG architectures, and ML workflows.',
        audiences: [
          'Generative AI Engineers',
          'AI Engineers',
          'Machine Learning Engineers',
          'LLM Developers',
          'RAG Developers',
          'Agentic AI Developers'
        ],
        benefits: [
          'Interactive AI architecture & workflow visuals',
          'Dedicated ML & LLM project breakdowns',
          'Research & experimentation sections'
        ],
        icon: 'sparkles'
      },
      {
        id: 'srv-custom',
        code: 'SERVICE 03',
        title: 'Custom Portfolio Websites',
        description:
          'Custom-designed portfolios built around your personal branding, real resume, and individual design preferences.',
        audiences: [
          'Personal branding',
          'Technical specialization',
          'Existing resume',
          'Real projects',
          'Individual design preferences'
        ],
        benefits: [
          'Content structured directly from your verified profile',
          'Custom color system & section ordering',
          'Clean, maintainable React & TypeScript source code'
        ],
        icon: 'sliders'
      },
      {
        id: 'srv-redesign',
        code: 'SERVICE 04',
        title: 'Portfolio Redesign',
        description:
          'Transform an outdated portfolio or plain resume link into a modern, credible digital identity.',
        audiences: [
          'Static HTML templates',
          'Outdated personal sites',
          'Plain resume-only profiles'
        ],
        benefits: [
          'Modern dark UI & typography upgrade',
          'Improved mobile usability for Instagram & LinkedIn traffic',
          'Clearer project & skill presentation for recruiters'
        ],
        icon: 'refresh'
      }
    ]
  },
  demos: [
    {
      id: 'demo-python',
      demoNumber: '01',
      variant: 'python',
      badge: 'DEMO 01',
      title: 'Python Developer Portfolio',
      category: 'Python Developer',
      description:
        'A modern developer portfolio showcasing Python development, backend engineering, APIs, and software projects.',
      technologies: ['Python', 'FastAPI', 'REST APIs', 'PostgreSQL', 'Automation'],
      features: [
        'Premium developer introduction',
        'Technical skill showcase',
        'Featured projects',
        'Professional experience',
        'Contact section'
      ],
      buttonLabel: 'Live Preview',
      url: 'https://profile-7w0ks8d96-luffy15.vercel.app/',
      previewDomain: 'profile-7w0ks8d96-luffy15.vercel.app',
      accentPrimary: '#22D3EE',
      accentSecondary: '#3B82F6'
    },
    {
      id: 'demo-flutter',
      demoNumber: '02',
      variant: 'flutter',
      badge: 'DEMO 02',
      title: 'Flutter Developer Portfolio',
      category: 'Flutter Developer',
      description:
        'A premium mobile developer portfolio showcasing Flutter, Dart, mobile applications, UI development, and app projects.',
      technologies: ['Flutter', 'Dart', 'Firebase', 'REST APIs', 'Mobile UI'],
      features: [
        'Mobile application showcase',
        'Smartphone mockups',
        'Technical skills',
        'Project details',
        'Professional experience'
      ],
      buttonLabel: 'Live Preview',
      url: 'https://profile-9oue54ial-luffy15.vercel.app/',
      previewDomain: 'profile-9oue54ial-luffy15.vercel.app',
      accentPrimary: '#8B5CF6',
      accentSecondary: '#38BDF8'
    },
    {
      id: 'demo-ai',
      demoNumber: '03',
      variant: 'ai',
      badge: 'DEMO 03',
      title: 'AI / GenAI Engineer Portfolio',
      category: 'AI / GenAI Engineer',
      description:
        'A futuristic AI engineer portfolio highlighting Generative AI, LLMs, RAG systems, AI agents, and intelligent applications.',
      technologies: ['Generative AI', 'LLMs', 'RAG', 'AI Agents', 'LangChain'],
      features: [
        'AI project showcase',
        'RAG architecture',
        'Agentic AI workflows',
        'Technical stack',
        'Research section'
      ],
      buttonLabel: 'Live Preview',
      url: 'https://profile-gesppm18z-luffy15.vercel.app/',
      previewDomain: 'profile-gesppm18z-luffy15.vercel.app',
      accentPrimary: '#8B5CF6',
      accentSecondary: '#06B6D4'
    }
  ],
  process: {
    heading: 'Your Portfolio. Five Simple Steps.',
    subtitle: 'A transparent, structured workflow from selecting a style to launching online.',
    steps: [
      {
        step: 'STEP 01',
        title: 'Choose Your Design',
        description: 'Explore our demo websites and select a preferred portfolio style.'
      },
      {
        step: 'STEP 02',
        title: 'Share Your Details',
        description:
          'Send your resume, profile information, technical skills, projects, and social links.'
      },
      {
        step: 'STEP 03',
        title: 'We Build Your Website',
        description: 'We customize the selected design using your real professional information.'
      },
      {
        step: 'STEP 04',
        title: 'Review & Approve',
        description: 'Preview the website and request revisions within the agreed package scope.'
      },
      {
        step: 'STEP 05',
        title: 'Launch & Handover',
        description:
          'Receive the deployed website and project source code according to the selected package.'
      }
    ]
  },
  pricing: {
    heading: 'Your Professional Portfolio Starts at ₹499.',
    supportingText: 'Affordable portfolio websites for developers who want to stand out.',
    packages: pricingPackages,
    scopeNotes: pricingScopeNotes
  },
  whyChooseUs: {
    heading: 'Built for Developers. Designed to Impress.',
    items: [
      {
        number: '01',
        title: 'Developer Focused',
        description:
          'We understand developer profiles, technical projects, and IT career requirements.',
        icon: 'terminal'
      },
      {
        number: '02',
        title: 'Modern Design',
        description: 'Professional layouts with contemporary visual experiences.',
        icon: 'palette'
      },
      {
        number: '03',
        title: 'Mobile Responsive',
        description: 'Websites optimized for mobile, tablet, and desktop.',
        icon: 'smartphone'
      },
      {
        number: '04',
        title: 'Affordable Starting Price',
        description: 'Portfolio packages designed to be accessible to developers.',
        icon: 'tag'
      },
      {
        number: '05',
        title: 'Source Code Handover',
        description: 'Customers receive their project source code as agreed.',
        icon: 'code'
      },
      {
        number: '06',
        title: 'Deployment Assistance',
        description: 'We help customers get their websites online with a clear deployment handover.',
        icon: 'rocket'
      }
    ]
  },
  faqs: faqItems,
  footerStatement: 'Helping developers turn skills into digital identities.'
};
