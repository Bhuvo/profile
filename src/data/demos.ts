export type DemoVariant = 'python' | 'flutter' | 'ai';

export interface PortfolioDemoItem {
  id: string;
  demoNumber: '01' | '02' | '03';
  variant: DemoVariant;
  badge: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  buttonLabel: string;
  url: string;
  previewDomain: string;
  accentPrimary: string;
  accentSecondary: string;
  screenshotUrl?: string;
}
