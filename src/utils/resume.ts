export interface ResumeCheckResult {
  available: boolean;
  reason?: string;
}

/**
 * Verifies `/resume.pdf` exists and serves an actual PDF payload
 * (preventing SPA fallback `index.html` from being downloaded as a corrupted PDF).
 */
export async function checkResumeAvailability(path: string = '/resume.pdf'): Promise<ResumeCheckResult> {
  try {
    const response = await fetch(path, { method: 'HEAD', cache: 'no-store' });
    const contentType = response.headers.get('content-type')?.toLowerCase() ?? '';
    const contentLength = Number(response.headers.get('content-length') ?? '0');

    if (!response.ok) {
      return {
        available: false,
        reason: 'Resume PDF is not uploaded to public/resume.pdf yet.'
      };
    }

    if (!contentType.includes('application/pdf')) {
      return {
        available: false,
        reason:
          'No PDF found at /resume.pdf (place the verified PDF file in public/resume.pdf to enable download).'
      };
    }

    if (Number.isFinite(contentLength) && contentLength === 0) {
      return {
        available: false,
        reason: 'The file at public/resume.pdf is empty.'
      };
    }

    return { available: true };
  } catch {
    return {
      available: false,
      reason: 'Unable to verify /resume.pdf availability right now.'
    };
  }
}

export function triggerFileDownload(path: string, filename: string): void {
  const link = document.createElement('a');
  link.href = path;
  link.download = filename;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
