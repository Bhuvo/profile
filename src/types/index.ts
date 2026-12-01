export interface PersonalInfo {
  name: string;
  brandMark: string;
  title: string;
  heroLabel: string;
  headlineTop: string;
  headlineBottom: string;
  heroDescription: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  heroTags: string[];
  positioningTags: string[];
  profileImageUrl: string | null;
  resumePath: string;
  footerTagline: string;
}

export interface SocialLinkConfig {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  url: string | null;
  displayValue: string | null;
  placeholderHint: string;
}

export interface ContactConfig {
  heading: string;
  description: string;
  recipientEmail: string | null;
  formEndpoint: string | null;
  configurationNotice: string;
}

export type SkillCategoryId =
  | 'programming'
  | 'dotnet'
  | 'frontend'
  | 'backend-database'
  | 'tools';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategoryId;
  description: string;
  iconKey: string;
  requiresProjectConfirmation?: boolean;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ExperienceEntry {
  id: string;
  company: string;
  designation: string;
  duration: string;
  location: string;
  summary?: string;
  responsibilities: string[];
  projects: string[];
  technologies: string[];
  achievements: string[];
  isConfigured: boolean;
}

export interface ProjectWorkflowStep {
  id: string;
  label: string;
  detail: string;
}

export interface AcademicProject {
  id: string;
  slug: string;
  code: string;
  title: string;
  category: string;
  description: string;
  problemStatement: string;
  solution: string;
  technologies: string[];
  keyFeatures: string[];
  architectureNotes: string[];
  workflowSteps: ProjectWorkflowStep[];
  screenshots: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  kind: 'academic';
}

export interface ProfessionalProject {
  id: string;
  slug: string;
  code: string;
  title: string;
  companyOrClient: string | null;
  category: string;
  businessProblem: string;
  technicalSolution: string;
  technologies: string[];
  architecture: string[];
  responsibilities: string[];
  keyFeatures: string[];
  achievements: string[];
  screenshots: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  isConfigured: boolean;
  kind: 'professional';
}

export type PortfolioProject = AcademicProject | ProfessionalProject;

export interface TrainingEntry {
  id: string;
  title: string;
  type: 'Industrial Visit' | 'Certification Course' | 'In-Plant Training';
  date: string;
  organizationOrLocation: string;
  courseCode?: string;
  status?: string;
  description: string;
}

export interface SeminarEntry {
  id: string;
  title: string;
  organizerOrVenue: string;
  category: string;
  highlights: string[];
}

export interface EducationEntry {
  id: string;
  code: string;
  degreeOrQualification: string;
  institution: string;
  year: string;
  percentage: number;
  percentageDisplay: string;
  isPrimary?: boolean;
}

export interface AchievementEntry {
  id: string;
  title: string;
  organization?: string;
  dateOrPeriod: string;
  category: 'Award' | 'Certificate' | 'Diploma' | 'Merit' | 'Competition';
  summary: string;
}

export interface HighlightMetric {
  id: string;
  label: string;
  value: number;
  suffix: string;
  context: string;
}
