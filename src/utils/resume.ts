export interface ResumeCheckResult {
  available: boolean;
  message: string;
}

export async function downloadConfiguredResume(url: string): Promise<ResumeCheckResult> {
  try {
    const response = await fetch(url, { method: 'HEAD', cache: 'no-store' });
    const contentType = response.headers.get('content-type')?.toLowerCase() ?? '';

    if (!response.ok || !contentType.includes('application/pdf')) {
      return {
        available: false,
        message: `Demo notice: Place a customer PDF at public${url} (or update profile.resumeUrl in src/data/profile.ts) to enable direct download.`
      };
    }

    const link = document.createElement('a');
    link.href = url;
    link.download = 'Jordan_Blake_Flutter_Developer_Resume.pdf';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return {
      available: true,
      message: 'Downloading resume PDF...'
    };
  } catch {
    return {
      available: false,
      message: `Unable to reach ${url}. Ensure public${url} exists or update profile.resumeUrl.`
    };
  }
}
