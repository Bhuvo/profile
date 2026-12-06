export type AIProjectCategory = 'All' | 'RAG' | 'Agents' | 'LLMs' | 'Fine-Tuning';

export interface AIProjectItem {
  id: string;
  code: string;
  title: string;
  category: Exclude<AIProjectCategory, 'All'>;
  description: string;
  overview: string;
  features: string[];
  technologies: string[];
  architectureNodes: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  isDemoShowcase: true;
}

export const aiProjects: AIProjectItem[] = [
  {
    id: 'rag-knowledge-assistant',
    code: 'AI-01',
    title: 'Intelligent RAG Knowledge Assistant',
    category: 'RAG',
    description:
      'An AI-powered knowledge assistant that allows users to interact with private documents using natural language and retrieval-augmented generation.',
    overview:
      'Illustrative demonstration showcase illustrating private document ingestion, semantic vector indexing, and citation-grounded natural-language answers.',
    features: [
      'PDF document ingestion',
      'Text chunking',
      'Embedding generation',
      'Vector search',
      'Context-aware responses',
      'Source citations'
    ],
    technologies: ['Python', 'FastAPI', 'LangChain', 'OpenAI API', 'Vector Database'],
    architectureNodes: [
      'PDF Upload',
      'Chunking & Embeddings',
      'Vector Search',
      'Grounded LLM Answer'
    ],
    githubUrl: null,
    liveDemoUrl: null,
    isDemoShowcase: true
  },
  {
    id: 'autonomous-research-agent',
    code: 'AI-02',
    title: 'Autonomous AI Research Agent',
    category: 'Agents',
    description:
      'An intelligent agentic system designed to research topics, collect relevant information, organize findings, and produce structured research summaries.',
    overview:
      'Illustrative agentic workflow demonstration showing goal decomposition, tool calling loops, and structured synthesis into readable briefs.',
    features: [
      'Goal-based task planning',
      'Tool calling',
      'Research workflows',
      'Information synthesis',
      'Structured reporting'
    ],
    technologies: ['Python', 'LangChain', 'LLMs', 'Agentic Workflows', 'FastAPI'],
    architectureNodes: [
      'Research Goal',
      'Task Planner',
      'Tool Execution',
      'Structured Brief'
    ],
    githubUrl: null,
    liveDemoUrl: null,
    isDemoShowcase: true
  },
  {
    id: 'ai-resume-intelligence',
    code: 'AI-03',
    title: 'AI Resume Intelligence Platform',
    category: 'LLMs',
    description:
      'An intelligent career assistant that evaluates resumes against job descriptions and generates contextual improvement recommendations.',
    overview:
      'Illustrative NLP & LLM matching showcase demonstrating semantic similarity scoring, skill-gap extraction, and targeted feedback.',
    features: [
      'Resume parsing',
      'Job description analysis',
      'Semantic matching',
      'Skill gap identification',
      'AI-generated recommendations'
    ],
    technologies: ['Python', 'FastAPI', 'OpenAI API', 'NLP', 'Embeddings'],
    architectureNodes: [
      'Resume + JD',
      'Embedding Match',
      'Gap Analysis',
      'Recommendations'
    ],
    githubUrl: null,
    liveDemoUrl: null,
    isDemoShowcase: true
  },
  {
    id: 'multi-agent-support-system',
    code: 'AI-04',
    title: 'Multi-Agent Customer Support System',
    category: 'Agents',
    description:
      'A multi-agent AI system that separates customer support responsibilities into specialized agents for intelligent request handling.',
    overview:
      'Illustrative multi-agent orchestration demo routing intents between triage, retrieval, and tool-execution agents.',
    features: [
      'Intent classification',
      'Agent routing',
      'Tool execution',
      'Knowledge retrieval',
      'Conversation management'
    ],
    technologies: ['Python', 'LLMs', 'Agentic AI', 'RAG', 'FastAPI'],
    architectureNodes: [
      'Intent Router',
      'Specialist Agent',
      'RAG + Tools',
      'Verified Reply'
    ],
    githubUrl: null,
    liveDemoUrl: null,
    isDemoShowcase: true
  },
  {
    id: 'ai-code-review-assistant',
    code: 'AI-05',
    title: 'AI Code Review Assistant',
    category: 'LLMs',
    description:
      'An AI-powered code analysis assistant that reviews code, identifies potential improvements, and generates development suggestions.',
    overview:
      'Illustrative developer productivity showcase connecting pull request diffs with structured LLM code review and maintainability tips.',
    features: [
      'Code analysis',
      'Pull request review',
      'Bug suggestion',
      'Code explanation',
      'Improvement recommendations'
    ],
    technologies: ['Python', 'GitHub API', 'OpenAI API', 'FastAPI'],
    architectureNodes: [
      'PR Diff Input',
      'Context Parser',
      'LLM Reviewer',
      'Inline Suggestions'
    ],
    githubUrl: null,
    liveDemoUrl: null,
    isDemoShowcase: true
  },
  {
    id: 'domain-specific-llm',
    code: 'AI-06',
    title: 'Fine-Tuned Domain-Specific LLM',
    category: 'Fine-Tuning',
    description:
      'A demonstration project exploring domain adaptation and evaluation of language models for specialized question-answering tasks.',
    overview:
      'Illustrative workflow demonstration outlining dataset curation, parameter-efficient adaptation concepts, evaluation benchmarks, and inference APIs (no unverified training claims).',
    features: [
      'Dataset preparation',
      'Model experimentation',
      'Fine-tuning workflow visualization',
      'Evaluation metrics',
      'Inference interface'
    ],
    technologies: ['Python', 'Hugging Face', 'Transformers', 'PyTorch'],
    architectureNodes: [
      'Curated Dataset',
      'Adapter Pipeline',
      'Eval Harness',
      'Inference API'
    ],
    githubUrl: null,
    liveDemoUrl: null,
    isDemoShowcase: true
  }
];
