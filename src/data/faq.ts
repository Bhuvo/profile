export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is included in the ₹499 portfolio?',
    answer:
      'The Starter package includes a one-page responsive developer portfolio with an introduction, skills, project showcase, contact details, and source code handover.'
  },
  {
    id: 'faq-2',
    question: 'Can I customize the design?',
    answer:
      'Yes. You can choose from our available demos, and we can customize the content and supported design elements based on your requirements.'
  },
  {
    id: 'faq-3',
    question: 'Do I receive the source code?',
    answer:
      'Yes. Source code handover is included in the advertised package.'
  },
  {
    id: 'faq-4',
    question: 'Will my portfolio work on mobile?',
    answer:
      'Yes. We design responsive websites for desktop, tablet, and mobile devices.'
  },
  {
    id: 'faq-5',
    question: 'Can you add my resume and projects?',
    answer:
      'Yes. Share your resume, project descriptions, and relevant links.'
  },
  {
    id: 'faq-6',
    question: 'Do you provide domain and hosting?',
    answer:
      'We provide deployment assistance. Domain registration and hosting charges, where applicable, are separate unless agreed otherwise.'
  },
  {
    id: 'faq-7',
    question: 'How do I order?',
    answer:
      'Visit our Instagram profile and send us a DM. We will guide you through the next steps.'
  },
  {
    id: 'faq-8',
    question: 'Can you build portfolios for different IT domains?',
    answer:
      'Yes. We support Python, Flutter, AI/GenAI, Full Stack, Java, C#, and other developer profiles.'
  }
];
