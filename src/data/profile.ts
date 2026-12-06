import { mobileProjects, type MobileAppProject } from './projects';

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ExperienceEntry {
  id: string;
  jobTitle: string;
  organizationPlaceholder: string;
  durationPlaceholder: string;
  description: string;
  technologies: string[];
  isSample: true;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  icon: 'compass' | 'palette' | 'smartphone' | 'plug' | 'shield' | 'rocket';
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  graduationYear: string;
  focus: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  track: string;
  issuerPlaceholder: string;
  statusLabel: string;
}

export interface GitHubRepoItem {
  id: string;
  name: string;
  description: string;
  language: string;
  topics: string[];
  url: string;
}

export interface FlutterDeveloperProfile {
  studioBrand: string;
  demoLabel: string;
  demoNotice: string;
  name: string;
  title: string;
  location: string;
  availability: {
    isOpen: boolean;
    label: string;
  };
  headline: string;
  hero: {
    headline: string;
    supportingText: string;
    description: string;
  };
  about: {
    heading: string;
    descriptionParagraphs: string[];
    featureCards: {
      title: string;
      description: string;
      icon: 'layers' | 'layout' | 'plug' | 'gauge';
    }[];
  };
  social: {
    githubUrl: string;
    linkedinUrl: string;
    email: string;
    githubUsername: string;
    isPlaceholder: boolean;
  };
  contact: {
    heading: string;
    description: string;
    formEndpoint: string | null;
  };
  resumeUrl: string;
  skills: SkillCategory[];
  projects: MobileAppProject[];
  experience: {
    heading: string;
    subtitle: string;
    entries: ExperienceEntry[];
  };
  process: {
    heading: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  education: EducationItem[];
  certifications: CertificationItem[];
  githubActivity: {
    subtitle: string;
    sampleNotice: string;
    languages: { name: string; shareLabel: string }[];
    repositories: GitHubRepoItem[];
    contributionMatrix: number[][];
  };
  footerStatement: string;
}

export const profile: FlutterDeveloperProfile = {
  studioBrand: 'DevFolio Studio',
  demoLabel: 'Demo 02 · Flutter Developer',
  demoNotice:
    'Illustrative Demo Profile — Created by DevFolio Studio to showcase mobile application developer portfolios.',
  name: 'Jordan Blake',
  title: 'Flutter Developer & Mobile Application Engineer',
  location: 'Chennai, India',
  availability: {
    isOpen: true,
    label: 'Available for opportunities'
  },
  headline: 'Building Beautiful Mobile Experiences with Flutter.',
  hero: {
    headline: 'Crafting Mobile Experiences That Matter.',
    supportingText: 'Flutter Developer | Dart | Firebase | Cross-Platform Apps',
    description:
      'I transform ideas into beautiful, responsive, and high-performance mobile applications for Android and iOS.'
  },
  about: {
    heading: 'Passionate About Building for Mobile.',
    descriptionParagraphs: [
      "Hey, I'm Jordan Blake, a Flutter developer passionate about creating beautiful, scalable, and high-performance mobile applications.",
      "I'm a mobile application developer focused on creating seamless digital experiences with Flutter and Dart. From intuitive interfaces to backend integrations, I enjoy building applications that combine beautiful design with reliable engineering.",
      'I specialize in cross-platform application development, intuitive UI experiences, API integration, Firebase services, and clean application architecture. I enjoy transforming ideas into mobile products that people love to use.'
    ],
    featureCards: [
      {
        title: 'Cross-Platform Development',
        description:
          'Single-codebase Android and iOS apps engineered with Flutter and Dart for consistent behavior.',
        icon: 'layers'
      },
      {
        title: 'UI/UX Implementation',
        description:
          'Responsive layouts, fluid transitions, and custom mobile design systems crafted with precision.',
        icon: 'layout'
      },
      {
        title: 'API & Backend Integration',
        description:
          'Reliable integration with REST APIs, Firebase Firestore, FastAPI, Django, and Node.js services.',
        icon: 'plug'
      },
      {
        title: 'Performance Optimization',
        description:
          'Smooth 60fps animations, efficient state management, and clean modular app architecture.',
        icon: 'gauge'
      }
    ]
  },
  social: {
    githubUrl: 'https://github.com/jordanblake-flutter-placeholder',
    linkedinUrl: 'https://linkedin.com/in/jordanblake-flutter-placeholder',
    email: 'jordan.blake.demo@example.com',
    githubUsername: 'jordanblake-flutter',
    isPlaceholder: true
  },
  contact: {
    heading: "Have an App Idea? Let's Build It.",
    description:
      "Interested in mobile application development, collaboration, or new opportunities? Let's connect.",
    formEndpoint: null
  },
  resumeUrl: '/resume.pdf',
  skills: [
    {
      id: 'programming',
      title: 'Programming',
      subtitle: 'Core languages for mobile apps, scripting, and relational queries.',
      items: ['Dart', 'Python', 'JavaScript', 'SQL']
    },
    {
      id: 'mobile',
      title: 'Mobile Development',
      subtitle: 'Cross-platform Android and iOS engineering fundamentals.',
      items: ['Flutter', 'Android', 'iOS', 'Responsive UI', 'State Management']
    },
    {
      id: 'ecosystem',
      title: 'Flutter Ecosystem',
      subtitle: 'State architecture and motion libraries in the Flutter stack.',
      items: ['GetX', 'Provider', 'BLoC', 'Riverpod', 'Flutter Animations']
    },
    {
      id: 'backend',
      title: 'Backend & APIs',
      subtitle: 'Cloud services, authentication, and custom API backends.',
      items: ['REST APIs', 'Firebase', 'Django', 'FastAPI', 'Node.js']
    },
    {
      id: 'databases',
      title: 'Databases',
      subtitle: 'Offline-first local storage and cloud/relational persistence.',
      items: ['Firebase Firestore', 'SQLite', 'PostgreSQL', 'MySQL']
    },
    {
      id: 'tools',
      title: 'Tools',
      subtitle: 'Mobile IDEs, version control, API testing, and UI handoff.',
      items: ['Android Studio', 'VS Code', 'Git', 'GitHub', 'Postman', 'Figma']
    }
  ],
  projects: mobileProjects,
  experience: {
    heading: 'Building Across the Mobile Ecosystem.',
    subtitle:
      'Illustrative demo timeline showing how Flutter roles and project milestones are structured. Replace with verified experience in src/data/profile.ts.',
    entries: [
      {
        id: 'exp-flutter-sample',
        jobTitle: 'Flutter Developer – Sample Professional Experience',
        organizationPlaceholder: 'Organization Placeholder (Editable)',
        durationPlaceholder: 'Duration Placeholder (e.g., 2024 – Present)',
        description:
          'Illustrative entry demonstrating how cross-platform Flutter architecture, state management, and Firebase integration responsibilities are presented.',
        technologies: ['Flutter', 'Dart', 'BLoC', 'Firebase', 'REST APIs'],
        isSample: true
      },
      {
        id: 'exp-mobile-sample',
        jobTitle: 'Mobile Application Development – Sample Project Experience',
        organizationPlaceholder: 'Studio / Team Placeholder (Editable)',
        durationPlaceholder: 'Duration Placeholder (e.g., 2023 – 2024)',
        description:
          'Illustrative entry highlighting responsive mobile UI implementation, offline SQLite caching, and collaborative Figma-to-Flutter workflows.',
        technologies: ['Flutter', 'Riverpod', 'SQLite', 'Postman', 'Figma'],
        isSample: true
      },
      {
        id: 'exp-personal-sample',
        jobTitle: 'Cross-Platform Engineering – Personal Projects',
        organizationPlaceholder: 'Independent Showcase Builds',
        durationPlaceholder: 'Ongoing Exploration',
        description:
          'Designing and prototyping mobile concepts spanning food delivery, healthcare booking, fintech tracking, and AI-assisted productivity.',
        technologies: ['Flutter', 'GetX', 'FastAPI', 'OpenAI API', 'GitHub'],
        isSample: true
      }
    ]
  },
  process: {
    heading: 'From Idea to App Store.',
    subtitle:
      'A structured mobile product workflow taking concepts from user discovery to store-ready builds.',
    steps: [
      {
        stepNumber: '01',
        title: 'Discovery & Planning',
        description: 'Understand the business idea, users, and requirements.',
        icon: 'compass'
      },
      {
        stepNumber: '02',
        title: 'UI/UX Design',
        description: 'Create intuitive application experiences and responsive interfaces.',
        icon: 'palette'
      },
      {
        stepNumber: '03',
        title: 'Development',
        description: 'Build cross-platform mobile applications using Flutter and Dart.',
        icon: 'smartphone'
      },
      {
        stepNumber: '04',
        title: 'Integration',
        description: 'Connect APIs, authentication, databases, and backend services.',
        icon: 'plug'
      },
      {
        stepNumber: '05',
        title: 'Testing & Optimization',
        description: 'Validate performance, usability, and application stability.',
        icon: 'shield'
      },
      {
        stepNumber: '06',
        title: 'Launch',
        description: 'Prepare the application for deployment and distribution.',
        icon: 'rocket'
      }
    ]
  },
  education: [
    {
      id: 'edu-placeholder-1',
      degree: 'Degree Placeholder (e.g., B.E. / B.Tech in Computer Science)',
      institution: 'Institution Placeholder (Editable)',
      graduationYear: 'Graduation Year Placeholder',
      focus: 'Mobile Software Engineering, Data Structures & Application Design'
    },
    {
      id: 'edu-placeholder-2',
      degree: 'Academic Track Placeholder (Editable)',
      institution: 'Institute / Program Placeholder',
      graduationYear: 'Year Placeholder',
      focus: 'Cross-Platform Mobile Development & UI Engineering'
    }
  ],
  certifications: [
    {
      id: 'cert-flutter',
      title: 'Flutter Development',
      track: 'Cross-Platform UI & App Architecture',
      issuerPlaceholder: 'Issuing Platform Placeholder (Editable)',
      statusLabel: 'Editable Credential Slot'
    },
    {
      id: 'cert-dart',
      title: 'Dart Programming',
      track: 'Asynchronous Programming & Null Safety',
      issuerPlaceholder: 'Issuing Platform Placeholder (Editable)',
      statusLabel: 'Editable Credential Slot'
    },
    {
      id: 'cert-mobile',
      title: 'Mobile Application Development',
      track: 'APIs, Firebase & Store Deployment',
      issuerPlaceholder: 'Issuing Platform Placeholder (Editable)',
      statusLabel: 'Editable Credential Slot'
    }
  ],
  githubActivity: {
    subtitle:
      'Configurable GitHub profile card, sample Flutter repositories, language mix, and illustrative activity grid.',
    sampleNotice:
      'Illustrative sample activity — replace githubUsername and repositories in src/data/profile.ts.',
    languages: [
      { name: 'Dart / Flutter', shareLabel: 'Primary' },
      { name: 'Python (FastAPI)', shareLabel: 'Backend' },
      { name: 'SQL / Firestore', shareLabel: 'Data' }
    ],
    repositories: [
      {
        id: 'repo-food',
        name: 'flutter-food-delivery-ui',
        description:
          'Sample multi-screen food ordering UI kit with cart state and live tracking steps.',
        language: 'Dart',
        topics: ['flutter', 'firebase', 'ui-kit'],
        url: 'https://github.com/jordanblake-flutter-placeholder/flutter-food-delivery-ui'
      },
      {
        id: 'repo-fintech',
        name: 'expense-tracker-sqlite',
        description:
          'Sample offline-first personal finance tracker using SQLite and clean BLoC architecture.',
        language: 'Dart',
        topics: ['flutter', 'sqlite', 'bloc'],
        url: 'https://github.com/jordanblake-flutter-placeholder/expense-tracker-sqlite'
      },
      {
        id: 'repo-health',
        name: 'telehealth-booking-app',
        description:
          'Sample appointment scheduling mobile interface connected to REST API services.',
        language: 'Dart',
        topics: ['flutter', 'rest-api', 'healthcare'],
        url: 'https://github.com/jordanblake-flutter-placeholder/telehealth-booking-app'
      },
      {
        id: 'repo-ai',
        name: 'ai-planner-companion',
        description:
          'Sample Flutter productivity client paired with a Python FastAPI smart-planning backend.',
        language: 'Dart',
        topics: ['flutter', 'python', 'openai'],
        url: 'https://github.com/jordanblake-flutter-placeholder/ai-planner-companion'
      }
    ],
    contributionMatrix: [
      [1, 3, 2, 1, 4, 2, 0],
      [2, 2, 3, 4, 2, 1, 1],
      [0, 2, 4, 3, 2, 2, 0],
      [3, 1, 2, 4, 3, 1, 1],
      [2, 3, 3, 2, 4, 2, 1],
      [1, 2, 4, 3, 3, 1, 0],
      [2, 4, 2, 3, 2, 2, 1],
      [3, 2, 3, 4, 3, 1, 1],
      [1, 3, 2, 2, 4, 3, 0],
      [2, 4, 3, 3, 2, 2, 1],
      [3, 2, 4, 3, 3, 1, 1],
      [2, 3, 3, 4, 2, 2, 0],
      [1, 2, 4, 3, 4, 2, 1],
      [3, 3, 2, 4, 3, 1, 1],
      [2, 4, 3, 3, 4, 2, 1],
      [3, 2, 4, 3, 3, 2, 0]
    ]
  },
  footerStatement: 'Designed with creativity. Engineered with Flutter.'
};
