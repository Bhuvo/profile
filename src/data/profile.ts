import { architectureBlueprints, type ArchitectureBlueprint } from './architectures';
import { aiProjects, type AIProjectItem } from './projects';

export interface TechStackCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface AICapabilityCard {
  id: string;
  code: string;
  title: string;
  description: string;
  pillars: string[];
  icon: 'cpu' | 'database' | 'bot' | 'chart';
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organizationPlaceholder: string;
  durationPlaceholder: string;
  description: string;
  technologies: string[];
  isSample: true;
}

export interface ResearchTopic {
  id: string;
  code: string;
  title: string;
  researchQuestion: string;
  technicalApproach: string;
  technologies: string[];
  evaluationMethodology: string;
  isIllustrative: true;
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

export interface AIEngineerProfile {
  studioBrand: string;
  demoLabel: string;
  demoDisclaimer: string;
  name: string;
  title: string;
  location: string;
  availability: {
    isOpen: boolean;
    label: string;
  };
  hero: {
    headline: string;
    supportingText: string;
    description: string;
    neuralNodes: {
      id: string;
      label: string;
      role: string;
      stack: string;
    }[];
  };
  about: {
    heading: string;
    paragraphs: string[];
    specialties: {
      title: string;
      description: string;
      icon: 'sparkles' | 'cpu' | 'bot' | 'brain';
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
  techStack: TechStackCategory[];
  projects: AIProjectItem[];
  architectures: ArchitectureBlueprint[];
  capabilities: AICapabilityCard[];
  experience: {
    heading: string;
    subtitle: string;
    entries: ExperienceEntry[];
  };
  research: {
    heading: string;
    subtitle: string;
    disclaimer: string;
    topics: ResearchTopic[];
  };
  githubActivity: {
    subtitle: string;
    sampleNotice: string;
    languageDistribution: { name: string; shareLabel: string }[];
    repositories: GitHubRepoItem[];
    contributionMatrix: number[][];
  };
  education: EducationItem[];
  certifications: CertificationItem[];
  footerText: string;
}

export const profile: AIEngineerProfile = {
  studioBrand: 'DevFolio Studio',
  demoLabel: 'Demo 03 · AI Engineer',
  demoDisclaimer:
    'Illustrative Demo Profile — Created by DevFolio Studio to showcase AI & Generative AI Engineer portfolios.',
  name: 'Alex Morgan',
  title: 'AI Engineer | Generative AI Developer',
  location: 'Chennai, India',
  availability: {
    isOpen: true,
    label: 'Open to AI Engineering Opportunities'
  },
  hero: {
    headline: "Engineering Intelligence. Building What's Next.",
    supportingText: 'AI Engineer | GenAI | LLMs | RAG | Agentic AI',
    description:
      'Building intelligent applications, AI-powered workflows, and next-generation software experiences using modern AI technologies.',
    neuralNodes: [
      {
        id: 'llms',
        label: 'LLMs',
        role: 'Structured reasoning, prompting & context orchestration',
        stack: 'OpenAI API · Anthropic API'
      },
      {
        id: 'rag',
        label: 'RAG',
        role: 'Chunking, embeddings & semantic vector retrieval',
        stack: 'LangChain · LlamaIndex'
      },
      {
        id: 'agents',
        label: 'AI Agents',
        role: 'Goal planning, tool calling & multi-agent routing',
        stack: 'MCP · Tool Calling'
      },
      {
        id: 'ml',
        label: 'Machine Learning',
        role: 'Data prep, experimentation & inference pipelines',
        stack: 'PyTorch · Scikit-learn'
      },
      {
        id: 'nlp',
        label: 'NLP',
        role: 'Text extraction, entity analysis & semantic matching',
        stack: 'Hugging Face · Transformers'
      },
      {
        id: 'automation',
        label: 'Automation',
        role: 'Event-driven AI workflows & FastAPI services',
        stack: 'FastAPI · Docker'
      }
    ]
  },
  about: {
    heading: 'Beyond Traditional Software Engineering.',
    paragraphs: [
      "Hi, I'm Alex Morgan, an AI Engineer passionate about building intelligent applications using Generative AI, Large Language Models, Machine Learning, and Agentic AI systems.",
      "I'm an AI Engineer interested in developing intelligent systems that combine software engineering, machine learning, and generative AI. My focus is on LLM-powered applications, retrieval systems, autonomous AI workflows, and practical AI product development.",
      'I enjoy transforming complex AI concepts into practical applications, scalable AI workflows, and intelligent products that solve real-world problems.'
    ],
    specialties: [
      {
        title: 'Generative AI Engineering',
        description:
          'Production-ready AI applications integrating foundation models, structured outputs, and prompt reliability.',
        icon: 'sparkles'
      },
      {
        title: 'Large Language Models',
        description:
          'Context window management, evaluation harnesses, and multi-provider LLM orchestration.',
        icon: 'cpu'
      },
      {
        title: 'Agentic AI Systems',
        description:
          'Tool-calling workflows, MCP integrations, task planning, and specialized multi-agent coordination.',
        icon: 'bot'
      },
      {
        title: 'Applied Machine Learning',
        description:
          'Data preparation, NLP pipelines, embedding search, and clean model inference integration.',
        icon: 'brain'
      }
    ]
  },
  social: {
    githubUrl: 'https://github.com/alexmorgan-ai-placeholder',
    linkedinUrl: 'https://linkedin.com/in/alexmorgan-ai-placeholder',
    email: 'alex.morgan.ai.demo@example.com',
    githubUsername: 'alexmorgan-ai',
    isPlaceholder: true
  },
  contact: {
    heading: "Let's Build the Next Intelligent Product.",
    description:
      "Have an AI idea, research opportunity, or interesting engineering challenge? Let's connect.",
    formEndpoint: null
  },
  resumeUrl: '/resume.pdf',
  techStack: [
    {
      id: 'programming',
      title: 'Programming',
      subtitle: 'Core languages for AI systems, data pipelines, and web interfaces.',
      items: ['Python', 'SQL', 'JavaScript', 'TypeScript']
    },
    {
      id: 'genai',
      title: 'Generative AI',
      subtitle: 'Model providers, orchestration frameworks, and prompt design.',
      items: [
        'OpenAI API',
        'Anthropic API',
        'Hugging Face',
        'LangChain',
        'LlamaIndex',
        'Prompt Engineering'
      ]
    },
    {
      id: 'llm-eng',
      title: 'LLM Engineering',
      subtitle: 'Retrieval, vector indexing, adaptation, and evaluation loops.',
      items: [
        'RAG',
        'Embeddings',
        'Vector Search',
        'Fine-Tuning',
        'Evaluation',
        'Context Management'
      ]
    },
    {
      id: 'agents',
      title: 'AI Agents',
      subtitle: 'Autonomous planning, tool execution, and multi-agent systems.',
      items: [
        'Agentic Workflows',
        'Tool Calling',
        'MCP',
        'Multi-Agent Systems',
        'Function Calling',
        'Workflow Orchestration'
      ]
    },
    {
      id: 'ml',
      title: 'Machine Learning',
      subtitle: 'Deep learning, classical ML, data analysis, and NLP.',
      items: ['Scikit-learn', 'PyTorch', 'TensorFlow', 'Pandas', 'NumPy', 'NLP']
    },
    {
      id: 'backend-infra',
      title: 'Backend & Infrastructure',
      subtitle: 'High-throughput APIs, vector stores, containers, and version control.',
      items: [
        'FastAPI',
        'Django',
        'PostgreSQL',
        'Vector Databases',
        'Docker',
        'Git',
        'REST APIs'
      ]
    }
  ],
  projects: aiProjects,
  architectures: architectureBlueprints,
  capabilities: [
    {
      id: 'cap-llm',
      code: 'CAPABILITY 01',
      title: 'LLM Application Development',
      description:
        'Architecting dependable LLM-powered software with validated inputs, deterministic schemas, and thoughtful context budgeting.',
      pillars: ['API integration', 'Prompt design', 'Context management', 'Structured outputs'],
      icon: 'cpu'
    },
    {
      id: 'cap-rag',
      code: 'CAPABILITY 02',
      title: 'Retrieval-Augmented Generation',
      description:
        'Connecting private knowledge bases to language models through clean chunking strategies, embeddings, and hybrid retrieval.',
      pillars: ['Document processing', 'Embeddings', 'Vector search', 'Context retrieval'],
      icon: 'database'
    },
    {
      id: 'cap-agents',
      code: 'CAPABILITY 03',
      title: 'Agentic AI Development',
      description:
        'Building autonomous workflows that plan tasks, invoke external tools safely, and coordinate specialized sub-agents.',
      pillars: ['Tool calling', 'Workflow orchestration', 'Task planning', 'Agent collaboration'],
      icon: 'bot'
    },
    {
      id: 'cap-ml',
      code: 'CAPABILITY 04',
      title: 'Machine Learning Engineering',
      description:
        'Bridging experimentation and production software with reproducible datasets, evaluation suites, and low-latency inference.',
      pillars: [
        'Data preparation',
        'Model experimentation',
        'Model evaluation',
        'Inference integration'
      ],
      icon: 'chart'
    }
  ],
  experience: {
    heading: 'Journey Into Intelligent Engineering.',
    subtitle:
      'Illustrative demo timeline showing how AI, GenAI, and ML engineering roles are structured. Replace with verified entries in src/data/profile.ts.',
    entries: [
      {
        id: 'exp-ai-sample',
        role: 'AI Engineering – Sample Professional Experience',
        organizationPlaceholder: 'Organization Placeholder (Editable)',
        durationPlaceholder: 'Duration Placeholder (e.g., 2024 – Present)',
        description:
          'Illustrative entry demonstrating ownership of LLM APIs, retrieval pipelines, FastAPI inference services, and automated evaluation.',
        technologies: ['Python', 'FastAPI', 'OpenAI API', 'RAG', 'Docker'],
        isSample: true
      },
      {
        id: 'exp-genai-sample',
        role: 'Generative AI Development – Sample Project Experience',
        organizationPlaceholder: 'Product / Lab Placeholder (Editable)',
        durationPlaceholder: 'Duration Placeholder (e.g., 2023 – 2024)',
        description:
          'Illustrative entry highlighting agentic tool-calling workflows, prompt engineering patterns, and vector database integration.',
        technologies: ['LangChain', 'LlamaIndex', 'Vector Databases', 'TypeScript', 'MCP'],
        isSample: true
      },
      {
        id: 'exp-ml-sample',
        role: 'Machine Learning – Sample Research Experience',
        organizationPlaceholder: 'Research Track Placeholder (Editable)',
        durationPlaceholder: 'Ongoing Exploration',
        description:
          'Illustrative entry covering dataset preparation, NLP pipelines, model evaluation benchmarks, and PyTorch experimentation.',
        technologies: ['PyTorch', 'Scikit-learn', 'Hugging Face', 'Pandas', 'NLP'],
        isSample: true
      }
    ]
  },
  research: {
    heading: 'Curiosity Drives Innovation.',
    subtitle:
      'Illustrative research interests and technical exploration topics — distinct from completed academic publications.',
    disclaimer:
      'Note: Topics below are illustrative areas of active exploration and architectural study, not published papers.',
    topics: [
      {
        id: 'res-rag',
        code: 'TOPIC 01',
        title: 'Retrieval-Augmented Generation Optimization',
        researchQuestion:
          'How do chunking granularity, hybrid dense-sparse retrieval, and reranking impact answer faithfulness on complex technical documents?',
        technicalApproach:
          'Compare semantic vs. structural chunking strategies paired with metadata filtering and cross-encoder reranking.',
        technologies: ['Python', 'LangChain', 'Embeddings', 'Vector Search'],
        evaluationMethodology:
          'Measure context precision, recall, and groundedness on curated synthetic Q&A test sets.',
        isIllustrative: true
      },
      {
        id: 'res-agents',
        code: 'TOPIC 02',
        title: 'Multi-Agent Collaboration',
        researchQuestion:
          'When does delegating subtasks across specialized agents with constrained toolsets outperform a single monolithic prompt?',
        technicalApproach:
          'Design supervisor-worker orchestration with explicit schema handoffs and bounded retry loops.',
        technologies: ['Agentic Workflows', 'MCP', 'Tool Calling', 'FastAPI'],
        evaluationMethodology:
          'Track task completion rate, tool-call accuracy, token overhead, and latency per workflow.',
        isIllustrative: true
      },
      {
        id: 'res-eval',
        code: 'TOPIC 03',
        title: 'LLM Evaluation and Reliability',
        researchQuestion:
          'How can automated regression suites catch prompt drift, schema violations, and hallucinated claims before deployment?',
        technicalApproach:
          'Combine deterministic JSON schema assertions with LLM-as-a-judge rubrics across representative edge cases.',
        technologies: ['Evaluation', 'Prompt Engineering', 'OpenAI API', 'Anthropic API'],
        evaluationMethodology:
          'Track pass rates across structured output checks, refusal accuracy, and latency percentiles.',
        isIllustrative: true
      },
      {
        id: 'res-domain-llm',
        code: 'TOPIC 04',
        title: 'Domain-Specific Language Models',
        researchQuestion:
          'What are the trade-offs between prompt/RAG engineering and parameter-efficient adaptation for specialized terminology?',
        technicalApproach:
          'Contrast zero-shot RAG baselines against lightweight adapter workflows on domain-specific Q&A tasks.',
        technologies: ['Hugging Face', 'PyTorch', 'Fine-Tuning', 'NLP'],
        evaluationMethodology:
          'Benchmark domain accuracy, inference cost, and maintainability across controlled validation splits.',
        isIllustrative: true
      }
    ]
  },
  githubActivity: {
    subtitle:
      'Configurable developer activity dashboard with sample AI repositories, language mix, and contribution visualization.',
    sampleNotice:
      'Illustrative sample demonstration data — connect live GitHub username in src/data/profile.ts.',
    languageDistribution: [
      { name: 'Python', shareLabel: 'Primary' },
      { name: 'TypeScript', shareLabel: 'Frontend' },
      { name: 'SQL / Vector', shareLabel: 'Data' }
    ],
    repositories: [
      {
        id: 'repo-rag',
        name: 'rag-knowledge-engine',
        description:
          'Sample FastAPI + LangChain retrieval service with chunking, embeddings, and citation output.',
        language: 'Python',
        topics: ['rag', 'fastapi', 'langchain'],
        url: 'https://github.com/alexmorgan-ai-placeholder/rag-knowledge-engine'
      },
      {
        id: 'repo-agent',
        name: 'autonomous-research-agent',
        description:
          'Sample goal-driven research agent demonstrating structured tool calling and synthesis.',
        language: 'Python',
        topics: ['agents', 'llm', 'tool-calling'],
        url: 'https://github.com/alexmorgan-ai-placeholder/autonomous-research-agent'
      },
      {
        id: 'repo-eval',
        name: 'llm-eval-harness',
        description:
          'Sample evaluation runner for checking structured JSON outputs and RAG faithfulness.',
        language: 'Python',
        topics: ['evaluation', 'openai', 'testing'],
        url: 'https://github.com/alexmorgan-ai-placeholder/llm-eval-harness'
      },
      {
        id: 'repo-mcp',
        name: 'mcp-workflow-toolkit',
        description:
          'Sample Model Context Protocol (MCP) server utilities for agentic tool orchestration.',
        language: 'TypeScript',
        topics: ['mcp', 'agents', 'automation'],
        url: 'https://github.com/alexmorgan-ai-placeholder/mcp-workflow-toolkit'
      }
    ],
    contributionMatrix: [
      [1, 3, 2, 4, 2, 1, 0],
      [2, 3, 4, 2, 3, 2, 1],
      [0, 2, 3, 4, 3, 1, 0],
      [3, 2, 4, 3, 2, 2, 1],
      [2, 4, 3, 2, 4, 2, 1],
      [1, 3, 4, 3, 3, 2, 0],
      [2, 2, 3, 4, 2, 3, 1],
      [3, 4, 2, 3, 4, 2, 1],
      [1, 3, 4, 2, 3, 2, 0],
      [2, 4, 3, 4, 3, 1, 1],
      [3, 2, 4, 3, 4, 2, 1],
      [2, 3, 3, 4, 2, 2, 0],
      [1, 3, 4, 3, 4, 3, 1],
      [3, 4, 2, 4, 3, 1, 1],
      [2, 4, 3, 3, 4, 2, 2],
      [3, 3, 4, 4, 3, 2, 1]
    ]
  },
  education: [
    {
      id: 'edu-ai-1',
      degree: 'Degree Placeholder (e.g., B.Tech in Computer Science / AI)',
      institution: 'Institution Placeholder (Editable)',
      graduationYear: 'Graduation Year Placeholder',
      focus: 'Artificial Intelligence, Machine Learning & Distributed Systems'
    },
    {
      id: 'edu-ai-2',
      degree: 'Academic Specialization Placeholder (Editable)',
      institution: 'Program / Institute Placeholder',
      graduationYear: 'Year Placeholder',
      focus: 'Natural Language Processing, Linear Algebra & Data Engineering'
    }
  ],
  certifications: [
    {
      id: 'cert-genai',
      title: 'Generative AI',
      track: 'LLMs, Prompting & Retrieval',
      issuerPlaceholder: 'Issuing Organization Placeholder (Editable)',
      statusLabel: 'Editable Credential Slot'
    },
    {
      id: 'cert-ml',
      title: 'Machine Learning',
      track: 'Supervised, Unsupervised & Deep Learning',
      issuerPlaceholder: 'Issuing Organization Placeholder (Editable)',
      statusLabel: 'Editable Credential Slot'
    },
    {
      id: 'cert-python',
      title: 'Python Development',
      track: 'Data Structures, APIs & Automation',
      issuerPlaceholder: 'Issuing Organization Placeholder (Editable)',
      statusLabel: 'Editable Credential Slot'
    },
    {
      id: 'cert-llm',
      title: 'LLM Engineering',
      track: 'RAG, Agents & Evaluation',
      issuerPlaceholder: 'Issuing Organization Placeholder (Editable)',
      statusLabel: 'Editable Credential Slot'
    }
  ],
  footerText: 'Building Tomorrow with Artificial Intelligence.'
};
