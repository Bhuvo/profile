import { useCallback, useEffect, useState } from 'react';
import { Info, X } from 'lucide-react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { profile } from './data/profile';
import { About } from './sections/About';
import { ArchitectureLab } from './sections/ArchitectureLab';
import { Capabilities } from './sections/Capabilities';
import { Contact } from './sections/Contact';
import { Education } from './sections/Education';
import { Experience } from './sections/Experience';
import { GitHub } from './sections/GitHub';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Research } from './sections/Research';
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
    <div className="relative min-h-screen bg-[#070710] text-[#F8FAFC]">
      {/* Neural Grid & Ambient Violet/Cyan Backdrop */}
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-neural-grid opacity-55" />
        <div className="absolute -top-48 left-1/3 w-[780px] h-[440px] rounded-full bg-gradient-to-r from-[#8B5CF6]/14 via-[#06B6D4]/10 to-[#3B82F6]/10 blur-[140px]" />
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
        <Projects onPlaceholderLinkClick={handlePlaceholderLinkClick} />
        <ArchitectureLab />
        <Capabilities />
        <Experience />
        <Research />
        <GitHub onPlaceholderLinkClick={handlePlaceholderLinkClick} />
        <Education />
        <Contact onPlaceholderLinkClick={handlePlaceholderLinkClick} />
      </main>

      <Footer onPlaceholderLinkClick={handlePlaceholderLinkClick} />

      {/* Toast Notification */}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0C1020]/95 border border-[#06B6D4]/40 text-[#F8FAFC] shadow-[0_14px_40px_rgba(0,0,0,0.8)] backdrop-blur-md"
        >
          <Info className="w-4 h-4 text-[#06B6D4] shrink-0" />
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
