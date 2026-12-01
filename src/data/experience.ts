import type { ExperienceEntry } from '../types';

/**
 * Centralized professional experience configuration.
 * Add verified employment entries below and set `isConfigured: true` once all fields
 * (company, designation, duration, location, responsibilities, technologies) are verified.
 * Incomplete entries are automatically excluded from public display.
 */
export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'exp-csharp-dotnet-template',
    company: '[TO BE CONFIGURED]',
    designation: '[TO BE CONFIGURED]',
    duration: '[TO BE CONFIGURED]',
    location: '[TO BE CONFIGURED]',
    responsibilities: ['[TO BE CONFIGURED WITH ACTUAL PROFESSIONAL RESPONSIBILITIES]'],
    projects: ['[TO BE CONFIGURED]'],
    technologies: ['[TO BE CONFIGURED]'],
    achievements: ['[TO BE CONFIGURED]'],
    isConfigured: false
  }
];

const PLACEHOLDER_TOKEN = '[TO BE CONFIGURED';

function hasRealContent(value: string | undefined): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && !trimmed.toUpperCase().includes(PLACEHOLDER_TOKEN);
}

export function isExperienceComplete(entry: ExperienceEntry): boolean {
  return (
    entry.isConfigured &&
    hasRealContent(entry.company) &&
    hasRealContent(entry.designation) &&
    hasRealContent(entry.duration) &&
    hasRealContent(entry.location) &&
    entry.responsibilities.some(hasRealContent) &&
    entry.technologies.some(hasRealContent)
  );
}

export function getVerifiedExperiences(): ExperienceEntry[] {
  return experienceEntries.filter(isExperienceComplete);
}
