import React from 'react';
import { FAQAccordion } from '../components/FAQAccordion';
import { SectionHeading } from '../components/SectionHeading';
import { siteConfig } from '../data/siteConfig';

export const FAQ: React.FC = () => {
  return (
    <section
      id="faq"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#10101C]/60 border-t border-[rgba(255,255,255,0.1)]"
    >
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          eyebrow="Customer FAQ"
          title="Questions? We've Got Answers."
          subtitle="Clear answers about our ₹499 Starter Portfolio, customization options, source code handover, and ordering."
          align="center"
        />

        <FAQAccordion items={siteConfig.faqs} />
      </div>
    </section>
  );
};
