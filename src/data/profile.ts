export type ProjectCategory = 'Python' | 'GenAI' | 'Backend' | 'Automation';

export interface SocialLinksConfig {
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  githubUsername: string;
  isPlaceholder: boolean;
}

export interface StatMetric {
  label: string;
  value: string;
  note: string;
}

export interface AboutHighlight {
  title: string;
  description: string;
  icon: 'server' | 'sparkles' | 'workflow' | 'cpu';
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: {
    name: string;
    tag?: string;
  }[];
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  solutionArchitecture: string;
  technologies: string[];
  categories: ProjectCategory[];
  highlights: string[];
  visualFlow: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  isDemoShowcase: true;
}

export interface ExperienceItem {
  id: string;
  role: string;
  contextLabel: string;
  duration: string;
  description: string;
  technologies: string[];
  isSample: true;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  graduationYear: string;
  focus: string;
  isPlaceholder: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  track: string;
  issuerPlaceholder: string;
  statusLabel: string;
  isPlaceholder: boolean;
}

export interface GitHubRepoCard {
  id: string;
  name: string;
  description: string;
  language: string;
  topics: string[];
  url: string;
  isSample: true;
}

export interface DeveloperProfile {
  studioBrand: string;
  demoNumber: string;
  demoDisclaimer: string;
  name: string;
  monogram: string;
  role: string;
  location: string;
  availability: {
    isOpen: boolean;
    label: string;
  };
  professionalHeadline: string;
  hero: {
    mainHeadline: string;
    supportingHeadline: string;
    description: string;
    techBadges: string[];
    codeSnippetTitle: string;
    codeSnippet: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    highlights: AboutHighlight[];
    sampleStatsLabel: string;
    sampleStats: StatMetric[];
  };
  social: SocialLinksConfig;
  contact: {
    heading: string;
    description: string;
    formEndpoint: string | null;
  };
  resumeUrl: string;
  skills: SkillCategory[];
  projects: ProjectItem[];
  experience: {
    heading: string;
    subtitle: string;
    items: ExperienceItem[];
  };
  education: EducationItem[];
  certifications: CertificationItem[];
  githubActivity: {
    subtitle: string;
    sampleNotice: string;
    repositories: GitHubRepoCard[];
    // 16 weeks x 7 days illustrative intensity levels (0..4)
    contributionMatrix: number[][];
  };
  footerText: string;
}

export const profile: DeveloperProfile = {
  studioBrand: 'DevFolio Studio',
  demoNumber: 'Demo 01',
  demoDisclaimer:
    'Illustrative Demo Profile — Created by DevFolio Studio to showcase Python & GenAI portfolio capabilities.',
  name: 'Alex Morgan',
  monogram: 'AM.',
  role: 'Python Developer & GenAI Engineer',
  location: 'Chennai, India',
  availability: {
    isOpen: true,
    label: 'Open to opportunities'
  },
  professionalHeadline: 'Building Intelligent Systems with Python, AI & Automation.',
  hero: {
    mainHeadline: 'Turning Ideas Into Intelligent Software.',
    supportingHeadline: 'Python Developer | GenAI Engineer | Backend Developer',
    description:
      'I build AI-powered applications, intelligent automation systems, and scalable backend solutions using Python and modern technologies.',
    techBadges: ['Python', 'FastAPI', 'LangChain', 'LLMs', 'RAG', 'Automation'],
    codeSnippetTitle: 'intelligent_system.py',
    codeSnippet: `class IntelligentSystem:
    def __init__(self):
        self.stack = [
            "Python",
            "FastAPI",
            "LangChain",
            "LLMs"
        ]

    def build(self):
        return "Ideas into intelligent software"`
  },
  about: {
    heading: 'Beyond Writing Code.',
    paragraphs: [
      "Hey, I'm Alex Morgan. I build intelligent applications, scalable backend systems, and AI-powered solutions that solve real-world problems.",
      "I'm a Python developer passionate about building intelligent software solutions. I enjoy working across backend engineering, AI integrations, LLM applications, and automation.",
      'My focus is on writing maintainable code, solving complex problems, and turning innovative ideas into working applications. My interests include Generative AI, Large Language Models, Retrieval-Augmented Generation, backend engineering, and intelligent automation.'
    ],
    highlights: [
      {
        title: 'Backend Development',
        description:
          'Designing clean REST APIs, modular services, and dependable PostgreSQL & MongoDB data layers with FastAPI, Django, and Flask.',
        icon: 'server'
      },
      {
        title: 'Generative AI',
        description:
          'Integrating OpenAI API, LangChain, Hugging Face models, and RAG pipelines with structured prompt engineering.',
        icon: 'sparkles'
      },
      {
        title: 'Intelligent Automation',
        description:
          'Connecting APIs, browser workflows, and data pipelines to eliminate repetitive manual operations.',
        icon: 'workflow'
      },
      {
        title: 'Problem Solving',
        description:
          'Breaking down complex engineering requirements into testable, maintainable, and practical Python systems.',
        icon: 'cpu'
      }
    ],
    sampleStatsLabel: 'Illustrative Demo Metrics',
    sampleStats: [
      { label: 'Projects', value: '06+', note: 'Sample showcase builds' },
      { label: 'Technologies', value: '12+', note: 'Python, AI & backend tools' },
      { label: 'Domains', value: '04', note: 'Python · GenAI · Backend · Automation' }
    ]
  },
  social: {
    githubUrl: 'https://github.com/alexmorgan-dev-placeholder',
    linkedinUrl: 'https://linkedin.com/in/alexmorgan-dev-placeholder',
    email: 'alex.morgan.demo@example.com',
    githubUsername: 'alexmorgan-dev',
    isPlaceholder: true
  },
  contact: {
    heading: "Let's Build Something Intelligent.",
    description: 'Have an interesting project, collaboration, or opportunity? Let’s connect.',
    // Set a Formspree / backend endpoint URL here when deploying for a customer;
    // when null, ContactForm uses an honest mailto: fallback.
    formEndpoint: null
  },
  resumeUrl: '/resume.pdf',
  skills: [
    {
      id: 'programming',
      title: 'Programming',
      subtitle: 'Core languages for backend services, scripting, and data querying.',
      skills: [
        { name: 'Python', tag: 'Core' },
        { name: 'JavaScript', tag: 'Web' },
        { name: 'SQL', tag: 'Querying' }
      ]
    },
    {
      id: 'backend',
      title: 'Backend Development',
      subtitle: 'API frameworks and relational/document persistence engines.',
      skills: [
        { name: 'FastAPI', tag: 'Async API' },
        { name: 'Django', tag: 'Fullstack' },
        { name: 'Flask', tag: 'Microservice' },
        { name: 'REST APIs', tag: 'Architecture' },
        { name: 'PostgreSQL', tag: 'Relational DB' },
        { name: 'MongoDB', tag: 'NoSQL DB' }
      ]
    },
    {
      id: 'genai',
      title: 'Generative AI',
      subtitle: 'LLM orchestration, retrieval pipelines, and structured prompting.',
      skills: [
        { name: 'OpenAI API', tag: 'LLMs' },
        { name: 'LangChain', tag: 'Orchestration' },
        { name: 'Hugging Face', tag: 'Models' },
        { name: 'RAG', tag: 'Retrieval' },
        { name: 'LLM Integration', tag: 'Apps' },
        { name: 'Prompt Engineering', tag: 'Reliability' }
      ]
    },
    {
      id: 'aiml',
      title: 'AI & Machine Learning',
      subtitle: 'Data processing, classical ML, and natural language workflows.',
      skills: [
        { name: 'Scikit-learn', tag: 'ML' },
        { name: 'Pandas', tag: 'DataFrames' },
        { name: 'NumPy', tag: 'Numerics' },
        { name: 'NLP', tag: 'Text' },
        { name: 'Model Integration', tag: 'Inference' }
      ]
    },
    {
      id: 'tools',
      title: 'Development Tools',
      subtitle: 'Version control, containerization, and API testing workflow.',
      skills: [
        { name: 'Git', tag: 'VCS' },
        { name: 'GitHub', tag: 'Collaboration' },
        { name: 'Docker', tag: 'Containers' },
        { name: 'VS Code', tag: 'IDE' },
        { name: 'Postman', tag: 'API Testing' }
      ]
    }
  ],
  projects: [
    {
      id: 'ai-resume-analyzer',
      code: 'DEMO 01',
      title: 'AI-Powered Resume Analyzer',
      shortDescription:
        'An intelligent resume analysis application that evaluates resume content against job descriptions and provides improvement suggestions.',
      overview:
        'Illustrative demonstration showcase showing how a FastAPI backend pairs structured parsing with LLM evaluation to score role alignment and surface actionable resume improvements.',
      problemStatement:
        'Candidates often struggle to understand how well their resume aligns with specific technical job descriptions and where key skills or phrasing are missing.',
      solutionArchitecture:
        'A React frontend submits resume text and a target job description to a Python + FastAPI API, which invokes structured OpenAI API prompts to return gap analysis and clarity suggestions.',
      technologies: ['Python', 'FastAPI', 'OpenAI API', 'React'],
      categories: ['Python', 'GenAI', 'Backend'],
      highlights: [
        'Role-to-resume keyword and competency alignment breakdown',
        'Structured JSON response schema via FastAPI Pydantic models',
        'Actionable bullet-point improvement recommendations'
      ],
      visualFlow: ['Resume Input', 'FastAPI Parser', 'OpenAI Evaluator', 'Improvement Report'],
      githubUrl: null,
      liveDemoUrl: null,
      isDemoShowcase: true
    },
    {
      id: 'customer-support-assistant',
      code: 'DEMO 02',
      title: 'Intelligent Customer Support Assistant',
      shortDescription:
        'An AI-powered conversational assistant designed to answer customer questions using an intelligent knowledge retrieval system.',
      overview:
        'Illustrative RAG showcase demonstrating grounded conversational support using LangChain, FastAPI, and vector embeddings over curated help documentation.',
      problemStatement:
        'Generic LLM chatbots hallucinate product policies when not grounded in verified, up-to-date help center documentation.',
      solutionArchitecture:
        'Documents are chunked and indexed in a vector database; incoming customer queries trigger semantic retrieval via LangChain before generating cited FastAPI streaming responses.',
      technologies: ['Python', 'LangChain', 'RAG', 'FastAPI', 'Vector Database'],
      categories: ['Python', 'GenAI', 'Backend'],
      highlights: [
        'Semantic top-k context retrieval from indexed knowledge bases',
        'Grounded response generation with source snippet references',
        'Modular FastAPI conversation endpoint ready for web widgets'
      ],
      visualFlow: ['User Query', 'Vector Search', 'LangChain Context', 'Grounded Answer'],
      githubUrl: null,
      liveDemoUrl: null,
      isDemoShowcase: true
    },
    {
      id: 'document-intelligence-platform',
      code: 'DEMO 03',
      title: 'Document Intelligence Platform',
      shortDescription:
        'A document processing solution that extracts useful information and enables users to query document content using natural language.',
      overview:
        'Illustrative NLP and LLM document workflow designed to transform unstructured files into searchable summaries, entities, and natural-language Q&A.',
      problemStatement:
        'Teams spend excessive manual hours scanning lengthy PDFs and technical reports to locate clauses, figures, and summaries.',
      solutionArchitecture:
        'Python ingestion pipelines normalize text and extract key entities via NLP before exposing natural-language querying endpoints through FastAPI and LLMs.',
      technologies: ['Python', 'NLP', 'LLMs', 'FastAPI'],
      categories: ['Python', 'GenAI', 'Backend'],
      highlights: [
        'Automated extraction of structured fields and key takeaways',
        'Natural-language Q&A interface across multi-section documents',
        'Clean REST API design for batch or single-file processing'
      ],
      visualFlow: ['Document Upload', 'NLP Extraction', 'LLM Synthesis', 'Structured Insights'],
      githubUrl: null,
      liveDemoUrl: null,
      isDemoShowcase: true
    },
    {
      id: 'automated-web-data-extractor',
      code: 'DEMO 04',
      title: 'Automated Web Data Extractor',
      shortDescription:
        'An automated data extraction application that collects structured information from permitted web sources.',
      overview:
        'Illustrative Python automation showcase combining BeautifulSoup and Playwright behind a FastAPI job interface for clean, permitted structured data collection.',
      problemStatement:
        'Manual copy-pasting from dynamic and static public web directories is slow, error-prone, and difficult to schedule consistently.',
      solutionArchitecture:
        'Playwright handles JavaScript-rendered pages while BeautifulSoup parses DOM nodes into validated schemas served via FastAPI export endpoints.',
      technologies: ['Python', 'BeautifulSoup', 'Playwright', 'FastAPI'],
      categories: ['Python', 'Backend', 'Automation'],
      highlights: [
        'Supports both static HTML parsing and headless browser rendering',
        'Schema normalization into clean JSON and CSV outputs',
        'Configurable extraction rules with polite request throttling'
      ],
      visualFlow: ['Target URL', 'Playwright / BS4', 'Schema Normalizer', 'JSON / CSV Export'],
      githubUrl: null,
      liveDemoUrl: null,
      isDemoShowcase: true
    },
    {
      id: 'ai-code-review-assistant',
      code: 'DEMO 05',
      title: 'AI Code Review Assistant',
      shortDescription:
        'A developer productivity tool that analyzes code and provides AI-assisted suggestions for improving readability and maintainability.',
      overview:
        'Illustrative developer tooling demo integrating GitHub pull request diffs with OpenAI API analysis to highlight potential bugs, complexity, and readability enhancements.',
      problemStatement:
        'Routine code style, edge-case checks, and maintainability feedback consume valuable engineering review cycles.',
      solutionArchitecture:
        'Python fetches pull request diffs via the GitHub API, filters changed hunks, and generates structured review annotations through OpenAI API.',
      technologies: ['Python', 'GitHub API', 'OpenAI API'],
      categories: ['Python', 'GenAI', 'Automation'],
      highlights: [
        'Diff-scoped analysis focused on modified functions and modules',
        'Readability, naming, and edge-case suggestion summaries',
        'Lightweight CLI and webhook-friendly Python architecture'
      ],
      visualFlow: ['PR Diff Fetch', 'Context Slicer', 'OpenAI Review', 'Actionable Feedback'],
      githubUrl: null,
      liveDemoUrl: null,
      isDemoShowcase: true
    },
    {
      id: 'intelligent-task-automation-system',
      code: 'DEMO 06',
      title: 'Intelligent Task Automation System',
      shortDescription:
        'An automation platform that connects multiple workflows and reduces repetitive manual operations.',
      overview:
        'Illustrative workflow orchestration showcase built in Python and FastAPI to connect webhook triggers, external APIs, and automated notifications.',
      problemStatement:
        'Disconnected operational tools force teams to repeat manual status updates, report formatting, and data syncing.',
      solutionArchitecture:
        'Event triggers hit a FastAPI router that executes modular Python workflow steps with retry handling, API connectors, and execution logs.',
      technologies: ['Python', 'APIs', 'Automation', 'FastAPI'],
      categories: ['Python', 'Backend', 'Automation'],
      highlights: [
        'Modular trigger-action pipeline for cross-service API orchestration',
        'Structured error handling and execution audit trail',
        'Extensible Python task handlers for rapid workflow additions'
      ],
      visualFlow: ['Webhook Trigger', 'Task Orchestrator', 'API Connectors', 'Logged Outcome'],
      githubUrl: null,
      liveDemoUrl: null,
      isDemoShowcase: true
    }
  ],
  experience: {
    heading: 'Professional Journey',
    subtitle:
      'Illustrative sample timeline demonstrating how engineering experience and project milestones are presented. Replace with verified roles in src/data/profile.ts.',
    items: [
      {
        id: 'exp-sample-python',
        role: 'Python Developer – Sample Experience',
        contextLabel: 'Illustrative Demo Entry',
        duration: 'Duration Placeholder (e.g., 2024 – Present)',
        description:
          'Sample entry illustrating how backend API ownership, Python service architecture, and automated testing responsibilities are showcased for a Python developer.',
        technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'REST APIs'],
        isSample: true
      },
      {
        id: 'exp-sample-backend',
        role: 'Backend Development – Sample Project Experience',
        contextLabel: 'Illustrative Demo Entry',
        duration: 'Duration Placeholder (e.g., 2023 – 2024)',
        description:
          'Sample entry illustrating API design, relational and NoSQL database modeling, authentication flows, and workflow automation services.',
        technologies: ['Django', 'Flask', 'MongoDB', 'Postman', 'Git'],
        isSample: true
      },
      {
        id: 'exp-sample-ai',
        role: 'AI Engineering – Personal Projects',
        contextLabel: 'Illustrative Demo Entry',
        duration: 'Ongoing Exploration',
        description:
          'Hands-on exploration of Generative AI workflows, Retrieval-Augmented Generation (RAG), structured prompt engineering, and Python developer tooling.',
        technologies: ['LangChain', 'OpenAI API', 'RAG', 'Hugging Face', 'NLP'],
        isSample: true
      }
    ]
  },
  education: [
    {
      id: 'edu-1',
      degree: 'B.E. / B.Tech in Computer Science (Placeholder)',
      institution: 'University / Engineering Institute Name (Editable)',
      graduationYear: 'Graduation Year Placeholder',
      focus: 'Computer Science, Algorithms, Databases & Software Engineering',
      isPlaceholder: true
    },
    {
      id: 'edu-2',
      degree: 'Specialization / Coursework Track (Placeholder)',
      institution: 'Academic or Technical Program Name (Editable)',
      graduationYear: 'Year Placeholder',
      focus: 'Python Programming, Machine Learning Foundations & Web Architecture',
      isPlaceholder: true
    }
  ],
  certifications: [
    {
      id: 'cert-python',
      title: 'Python Development',
      track: 'Core Language & Software Engineering',
      issuerPlaceholder: 'Issuing Organization Placeholder (Editable)',
      statusLabel: 'Editable Credential Slot',
      isPlaceholder: true
    },
    {
      id: 'cert-genai',
      title: 'Generative AI',
      track: 'LLMs, RAG & Prompt Engineering',
      issuerPlaceholder: 'Issuing Organization Placeholder (Editable)',
      statusLabel: 'Editable Credential Slot',
      isPlaceholder: true
    },
    {
      id: 'cert-backend',
      title: 'Backend Engineering',
      track: 'APIs, Databases & Container Tooling',
      issuerPlaceholder: 'Issuing Organization Placeholder (Editable)',
      statusLabel: 'Editable Credential Slot',
      isPlaceholder: true
    }
  ],
  githubActivity: {
    subtitle:
      'Configurable developer activity section illustrating open-source repositories and coding cadence.',
    sampleNotice:
      'Illustrative demo repositories and activity heatmap — configure githubUsername in src/data/profile.ts.',
    repositories: [
      {
        id: 'repo-1',
        name: 'fastapi-rag-starter',
        description:
          'Sample modular template pairing FastAPI async endpoints with LangChain RAG retrieval.',
        language: 'Python',
        topics: ['fastapi', 'rag', 'langchain'],
        url: 'https://github.com/alexmorgan-dev-placeholder/fastapi-rag-starter',
        isSample: true
      },
      {
        id: 'repo-2',
        name: 'ai-resume-evaluator',
        description:
          'Sample structured LLM evaluation pipeline for matching resumes against job criteria.',
        language: 'Python',
        topics: ['openai', 'pydantic', 'react'],
        url: 'https://github.com/alexmorgan-dev-placeholder/ai-resume-evaluator',
        isSample: true
      },
      {
        id: 'repo-3',
        name: 'playwright-data-pipeline',
        description:
          'Sample permitted web extraction runner with BeautifulSoup parsing and JSON export.',
        language: 'Python',
        topics: ['playwright', 'beautifulsoup', 'automation'],
        url: 'https://github.com/alexmorgan-dev-placeholder/playwright-data-pipeline',
        isSample: true
      },
      {
        id: 'repo-4',
        name: 'workflow-task-engine',
        description:
          'Sample event-driven Python automation service connecting REST webhooks and APIs.',
        language: 'Python',
        topics: ['automation', 'apis', 'docker'],
        url: 'https://github.com/alexmorgan-dev-placeholder/workflow-task-engine',
        isSample: true
      }
    ],
    contributionMatrix: [
      [1, 2, 0, 3, 2, 1, 0],
      [2, 3, 2, 4, 1, 2, 1],
      [0, 1, 3, 2, 3, 1, 0],
      [3, 2, 4, 3, 2, 0, 1],
      [1, 3, 2, 2, 4, 2, 1],
      [2, 1, 3, 4, 3, 2, 0],
      [0, 2, 2, 3, 1, 3, 2],
      [3, 4, 2, 1, 3, 2, 1],
      [2, 2, 4, 3, 2, 1, 0],
      [1, 3, 3, 2, 4, 2, 1],
      [2, 4, 1, 3, 3, 1, 2],
      [3, 2, 3, 4, 2, 2, 1],
      [1, 2, 2, 3, 4, 3, 1],
      [2, 3, 4, 2, 3, 1, 0],
      [3, 2, 3, 4, 3, 2, 2],
      [2, 4, 3, 3, 4, 2, 1]
    ]
  },
  footerText: 'Designed with passion and built with Python.'
};
