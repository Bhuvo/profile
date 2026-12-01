import React from 'react';
import { About } from '../../components/About/About';
import { Achievements } from '../../components/Achievements/Achievements';
import { Contact } from '../../components/Contact/Contact';
import { Education } from '../../components/Education/Education';
import { Experience } from '../../components/Experience/Experience';
import { Hero } from '../../components/Hero/Hero';
import { Projects } from '../../components/Projects/Projects';
import { Skills } from '../../components/Skills/Skills';
import { Training } from '../../components/Training/Training';
import { SectionProgressRail } from '../../components/UI/SectionProgressRail';
import { useActiveSection } from '../../hooks/useActiveSection';
import type { ResumeStatus } from '../../hooks/useResumeDownload';
import type { SocialLinkConfig } from '../../types';

const HOME_SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'training', label: 'Training' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' }
];

interface HomeProps {
  resumeStatus: ResumeStatus;
  resumeMessage: string | null;
  onDownloadResume: () => void;
  onUnconfiguredSocial: (item: SocialLinkConfig) => void;
}

export const Home: React.FC<HomeProps> = ({
  resumeStatus,
  resumeMessage,
  onDownloadResume,
  onUnconfiguredSocial
}) => {
  const activeSection = useActiveSection(
    HOME_SECTIONS.map((s) => s.id),
    150
  );

  return (
    <>
      <SectionProgressRail sections={HOME_SECTIONS} activeSection={activeSection} />

      <main className="relative z-10 flex flex-col">
        <Hero
          onDownloadResume={onDownloadResume}
          onUnconfiguredSocial={onUnconfiguredSocial}
        />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Training />
        <Education />
        <Achievements />
        <Contact
          resumeStatus={resumeStatus}
          resumeMessage={resumeMessage}
          onDownloadResume={onDownloadResume}
          onUnconfiguredSocial={onUnconfiguredSocial}
        />
      </main>
    </>
  );
};
