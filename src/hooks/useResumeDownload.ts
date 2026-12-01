import { useCallback, useState } from 'react';
import { personalInfo } from '../data/personal';
import { checkResumeAvailability, triggerFileDownload, type ResumeCheckResult } from '../utils/resume';

export type ResumeStatus = 'idle' | 'checking' | 'downloaded' | 'missing';

export function useResumeDownload() {
  const [status, setStatus] = useState<ResumeStatus>('idle');
  const [message, setMessage] = useState<string | null>(null);

  const handleDownloadResume = useCallback(async (): Promise<ResumeCheckResult> => {
    setStatus('checking');
    setMessage(null);

    const result = await checkResumeAvailability(personalInfo.resumePath);
    if (result.available) {
      triggerFileDownload(personalInfo.resumePath, 'S_Lalitha_Resume.pdf');
      setStatus('downloaded');
      setMessage('Downloading S. Lalitha resume PDF...');
    } else {
      setStatus('missing');
      setMessage(
        result.reason ??
          'Resume PDF not found at /resume.pdf. Place the verified PDF in public/resume.pdf.'
      );
    }
    return result;
  }, []);

  const clearResumeMessage = useCallback(() => {
    setStatus('idle');
    setMessage(null);
  }, []);

  return {
    status,
    message,
    handleDownloadResume,
    clearResumeMessage
  };
}
