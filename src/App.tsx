import { useCallback, useEffect, useState } from 'react';
import { Info, X } from 'lucide-react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import type { PricingPackage } from './data/pricing';
import { siteConfig } from './data/siteConfig';
import { BeforeAfter } from './sections/BeforeAfter';
import { FAQ } from './sections/FAQ';
import { FinalCTA } from './sections/FinalCTA';
import { Hero } from './sections/Hero';
import { Instagram } from './sections/Instagram';
import { PortfolioDemos } from './sections/PortfolioDemos';
import { Pricing } from './sections/Pricing';
import { Process } from './sections/Process';
import { Services } from './sections/Services';
import { ValueProposition } from './sections/ValueProposition';
import { WhyChooseUs } from './sections/WhyChooseUs';

export function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress((window.scrollY / total) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 5000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const handleSelectPackage = useCallback((pkg: PricingPackage) => {
    setNotice(
      `Selected ${pkg.name} (${pkg.price}). Scroll to the Order Form below or DM ${siteConfig.instagramHandle} on Instagram!`
    );
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="relative min-h-screen bg-[#080810] text-[#F8FAFC]">
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] transition-[width] duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Ambient Grid & Soft Violet/Cyan Lighting */}
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-studio-grid opacity-60" />
        <div className="absolute -top-52 left-1/2 -translate-x-1/2 w-[860px] h-[440px] rounded-full bg-gradient-to-r from-[#8B5CF6]/15 via-[#06B6D4]/12 to-transparent blur-[140px]" />
      </div>

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <ValueProposition />
        <Services />
        <PortfolioDemos />
        <Process />
        <Pricing onSelectPackage={handleSelectPackage} />
        <WhyChooseUs />
        <BeforeAfter />
        <FAQ />
        <Instagram />
        <FinalCTA />
      </main>

      <Footer />

      {/* Toast Notification */}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] flex items-center gap-3 px-4 py-3 rounded-xl bg-[#10101C]/95 border border-[#8B5CF6]/40 text-[#F8FAFC] shadow-[0_14px_40px_rgba(0,0,0,0.8)] backdrop-blur-md"
        >
          <Info className="w-4 h-4 text-[#06B6D4] shrink-0" />
          <span className="text-xs sm:text-sm leading-snug">{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss notification"
            className="text-[#A1A1AA] hover:text-[#F8FAFC] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
