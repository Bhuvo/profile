import React from 'react';

interface SectionItem {
  id: string;
  label: string;
}

interface SectionProgressRailProps {
  sections: SectionItem[];
  activeSection: string;
}

export const SectionProgressRail: React.FC<SectionProgressRailProps> = ({
  sections,
  activeSection
}) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      aria-label="Section progress"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
    >
      {sections.map((section) => {
        const isActive = activeSection === section.id;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => scrollToSection(section.id)}
            className="group flex items-center gap-2.5 py-0.5 cursor-pointer"
            aria-label={`Jump to ${section.label}`}
          >
            <span
              className={`text-[11px] font-mono-code tracking-wide transition-all duration-200 ${
                isActive
                  ? 'opacity-100 text-[#60A5FA] translate-x-0'
                  : 'opacity-0 group-hover:opacity-100 text-[#A6B4C8] translate-x-1 group-hover:translate-x-0'
              }`}
            >
              {section.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-200 ${
                isActive
                  ? 'w-3 h-3 bg-[#06B6D4] shadow-[0_0_10px_rgba(6,182,212,0.85)]'
                  : 'w-2 h-2 bg-[#A6B4C8]/35 group-hover:bg-[#60A5FA]/80'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
};
