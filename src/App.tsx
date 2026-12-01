import { useCallback, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer/Footer';
import { Navbar } from './components/Navbar/Navbar';
import { CustomCursor } from './components/UI/CustomCursor';
import { ParticlesBackground } from './components/UI/ParticlesBackground';
import { ScrollProgressBar } from './components/UI/ScrollProgressBar';
import { ScrollToTop } from './components/UI/ScrollToTop';
import { Toast } from './components/UI/Toast';
import { useResumeDownload } from './hooks/useResumeDownload';
import { Home } from './pages/Home/Home';
import { ProjectDetails } from './pages/ProjectDetails/ProjectDetails';
import type { SocialLinkConfig } from './types';

export function App() {
  const { status: resumeStatus, message: resumeMessage, handleDownloadResume } =
    useResumeDownload();

  const [toastState, setToastState] = useState<{
    open: boolean;
    message: string;
    variant: 'info' | 'success' | 'warning';
  }>({
    open: false,
    message: '',
    variant: 'info'
  });

  const showToast = useCallback(
    (message: string, variant: 'info' | 'success' | 'warning' = 'info') => {
      setToastState({ open: true, message, variant });
    },
    []
  );

  const handleResumeClick = useCallback(async () => {
    const result = await handleDownloadResume();
    if (!result.available) {
      showToast(
        result.reason ??
          'Resume PDF not found at /resume.pdf. Place the verified PDF in public/resume.pdf.',
        'warning'
      );
    } else {
      showToast('Downloading S. Lalitha resume PDF...', 'success');
    }
  }, [handleDownloadResume, showToast]);

  const handleUnconfiguredSocial = useCallback(
    (item: SocialLinkConfig) => {
      showToast(item.placeholderHint, 'info');
    },
    [showToast]
  );

  return (
    <div className="relative min-h-screen bg-[#080D18] text-[#F8FAFC]">
      <ScrollProgressBar />
      <CustomCursor />
      <ParticlesBackground />

      <Navbar
        onDownloadResume={handleResumeClick}
        onUnconfiguredSocial={handleUnconfiguredSocial}
      />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              resumeStatus={resumeStatus}
              resumeMessage={resumeMessage}
              onDownloadResume={handleResumeClick}
              onUnconfiguredSocial={handleUnconfiguredSocial}
            />
          }
        />
        <Route path="/projects/:slug" element={<ProjectDetails />} />
        <Route
          path="*"
          element={
            <Home
              resumeStatus={resumeStatus}
              resumeMessage={resumeMessage}
              onDownloadResume={handleResumeClick}
              onUnconfiguredSocial={handleUnconfiguredSocial}
            />
          }
        />
      </Routes>

      <Footer onUnconfiguredSocial={handleUnconfiguredSocial} />
      <ScrollToTop />

      <Toast
        isOpen={toastState.open}
        message={toastState.message}
        variant={toastState.variant}
        onClose={() => setToastState((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}

export default App;
