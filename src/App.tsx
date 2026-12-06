import { useCallback, useEffect, useState } from 'react';
import { Info, X } from 'lucide-react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { profile } from './data/profile';
import { About } from './sections/About';
import { AppsShowcase } from './sections/AppsShowcase';
import { Contact } from './sections/Contact';
import { DevelopmentProcess } from './sections/DevelopmentProcess';
import { Education } from './sections/Education';
import { Experience } from './sections/Experience';
import { GitHub } from './sections/GitHub';
import { Hero } from './sections/Hero';
import { Skills } from './sections/Skills';
import { downloadConfiguredResume } from './utils/resume';

export function App() {
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 5000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const handleDownloadResume = useCallback(async () => {
    const result = await downloadConfiguredResume(profile.resumeUrl);
    setNotice(result.message);
  }, []);

  const handlePlaceholderLinkClick = useCallback((label: string) => {
    setNotice(
      `${label} is a configurable demo placeholder. Update src/data/profile.ts or src/data/projects.ts.`
    );
  }, []);

  return (
    <div className="relative min-h-screen bg-[#080A12] text-[#F8FAFC]">
      {/* Ambient Grid & Soft Violet/Sky Gradient Glow */}
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-mobile-grid opacity-55" />
        <div className="absolute -top-48 right-1/4 w-[760px] h-[440px] rounded-full bg-gradient-to-r from-[#8B5CF6]/12 via-[#38BDF8]/10 to-transparent blur-[140px]" />
      </div>

      <Navbar
        onDownloadResume={handleDownloadResume}
        onPlaceholderLinkClick={handlePlaceholderLinkClick}
      />

      <main className="relative z-10">
        <Hero
          onDownloadResume={handleDownloadResume}
          onPlaceholderLinkClick={handlePlaceholderLinkClick}
        />
        <About />
        <Skills />
        <AppsShowcase onPlaceholderLinkClick={handlePlaceholderLinkClick} />
        <Experience />
        <DevelopmentProcess />
        <Education />
        <GitHub onPlaceholderLinkClick={handlePlaceholderLinkClick} />
        <Contact onPlaceholderLinkClick={handlePlaceholderLinkClick} />
      </main>

      <Footer onPlaceholderLinkClick={handlePlaceholderLinkClick} />

      {/* Toast Notification */}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] flex items-center gap-3 px-4 py-3 rounded-xl bg-[#101525]/95 border border-[#8B5CF6]/40 text-[#F8FAFC] shadow-[0_14px_40px_rgba(0,0,0,0.75)] backdrop-blur-md"
        >
          <Info className="w-4 h-4 text-[#38BDF8] shrink-0" />
          <span className="text-xs sm:text-sm leading-snug">{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss notification"
            className="text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
