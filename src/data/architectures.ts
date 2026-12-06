export interface ArchitectureStepNode {
  id: string;
  title: string;
  shortExplanation: string;
  detailNote: string;
  iconKey:
    | 'file'
    | 'scan'
    | 'scissors'
    | 'vector'
    | 'database'
    | 'search'
    | 'cpu'
    | 'sparkles'
    | 'target'
    | 'bot'
    | 'list'
    | 'wrench'
    | 'play'
    | 'check'
    | 'globe'
    | 'server'
    | 'layers';
}

export interface ArchitectureBlueprint {
  id: 'rag' | 'agent' | 'llm-app';
  label: string;
  title: string;
  summary: string;
  nodes: ArchitectureStepNode[];
}

export const architectureBlueprints: ArchitectureBlueprint[] = [
  {
    id: 'rag',
    label: '01 · RAG Pipeline',
    title: 'Retrieval-Augmented Generation Pipeline',
    summary:
      'Grounds LLM responses in private or domain-specific knowledge by indexing document embeddings and retrieving relevant context at query time.',
    nodes: [
      {
        id: 'rag-1',
        title: 'Documents',
        shortExplanation: 'Private PDFs, markdown & knowledge files',
        detailNote: 'Raw domain files enter the ingestion pipeline from secure storage.',
        iconKey: 'file'
      },
      {
        id: 'rag-2',
        title: 'Text Extraction',
        shortExplanation: 'Clean parsing of raw document text',
        detailNote: 'Extracts normalized text, headings, and metadata while stripping noise.',
        iconKey: 'scan'
      },
      {
        id: 'rag-3',
        title: 'Chunking',
        shortExplanation: 'Context-preserving overlapping segments',
        detailNote: 'Splits text into token-bounded chunks so retrieval stays focused and coherent.',
        iconKey: 'scissors'
      },
      {
        id: 'rag-4',
        title: 'Embeddings',
        shortExplanation: 'Dense semantic vector representations',
        detailNote: 'Maps each chunk into a high-dimensional vector capturing semantic meaning.',
        iconKey: 'vector'
      },
      {
        id: 'rag-5',
        title: 'Vector Database',
        shortExplanation: 'Indexed similarity search store',
        detailNote: 'Stores vectors alongside source metadata for fast nearest-neighbor queries.',
        iconKey: 'database'
      },
      {
        id: 'rag-6',
        title: 'Semantic Retrieval',
        shortExplanation: 'Top-k relevant context matching',
        detailNote: 'Embeds the user query and fetches the highest-similarity document chunks.',
        iconKey: 'search'
      },
      {
        id: 'rag-7',
        title: 'LLM Context',
        shortExplanation: 'Augmented prompt with grounded snippets',
        detailNote: 'Injects retrieved passages and citation instructions into the model prompt.',
        iconKey: 'cpu'
      },
      {
        id: 'rag-8',
        title: 'AI Response',
        shortExplanation: 'Cited, context-aware answer output',
        detailNote: 'Generates a grounded answer referencing the retrieved source segments.',
        iconKey: 'sparkles'
      }
    ]
  },
  {
    id: 'agent',
    label: '02 · AI Agent Workflow',
    title: 'Autonomous AI Agent Execution Loop',
    summary:
      'Breaks high-level user goals into planned steps, selects external tools, executes actions, and evaluates results before responding.',
    nodes: [
      {
        id: 'agent-1',
        title: 'User Goal',
        shortExplanation: 'High-level objective or multi-step task',
        detailNote: 'User specifies the desired outcome rather than rigid step-by-step clicks.',
        iconKey: 'target'
      },
      {
        id: 'agent-2',
        title: 'AI Agent',
        shortExplanation: 'Reasoning core managing state & memory',
        detailNote: 'Coordinates context, instructions, and available tool schemas.',
        iconKey: 'bot'
      },
      {
        id: 'agent-3',
        title: 'Planning',
        shortExplanation: 'Decomposes goal into ordered subtasks',
        detailNote: 'Determines which intermediate facts or actions are needed first.',
        iconKey: 'list'
      },
      {
        id: 'agent-4',
        title: 'Tool Selection',
        shortExplanation: 'Chooses APIs, search, or code tools',
        detailNote: 'Matches the current subtask to the safest, most relevant function call.',
        iconKey: 'wrench'
      },
      {
        id: 'agent-5',
        title: 'Tool Execution',
        shortExplanation: 'Runs validated structured tool calls',
        detailNote: 'Executes the selected API or retrieval tool and captures structured output.',
        iconKey: 'play'
      },
      {
        id: 'agent-6',
        title: 'Result Evaluation',
        shortExplanation: 'Verifies completeness & accuracy',
        detailNote: 'Checks whether the goal is satisfied or another reasoning iteration is required.',
        iconKey: 'check'
      },
      {
        id: 'agent-7',
        title: 'Final Response',
        shortExplanation: 'Synthesized, actionable user output',
        detailNote: 'Delivers a structured summary backed by verified tool observations.',
        iconKey: 'sparkles'
      }
    ]
  },
  {
    id: 'llm-app',
    label: '03 · LLM App Architecture',
    title: 'Production LLM Application Stack',
    summary:
      'End-to-end request lifecycle connecting a responsive web client through FastAPI orchestration to model providers and structured response post-processing.',
    nodes: [
      {
        id: 'llm-1',
        title: 'Frontend',
        shortExplanation: 'Interactive React & TypeScript interface',
        detailNote: 'Captures user prompts, streams tokens, and renders structured UI cards.',
        iconKey: 'globe'
      },
      {
        id: 'llm-2',
        title: 'FastAPI Backend',
        shortExplanation: 'Async validation, auth & rate limits',
        detailNote: 'Validates payloads with Pydantic schemas and enforces API guardrails.',
        iconKey: 'server'
      },
      {
        id: 'llm-3',
        title: 'LLM Orchestration',
        shortExplanation: 'Prompt templates, memory & routing',
        detailNote: 'Assembles system instructions, conversation state, and retrieval context.',
        iconKey: 'layers'
      },
      {
        id: 'llm-4',
        title: 'Model Provider',
        shortExplanation: 'OpenAI, Anthropic, or hosted weights',
        detailNote: 'Executes inference with configured temperature, tools, and JSON schemas.',
        iconKey: 'cpu'
      },
      {
        id: 'llm-5',
        title: 'Response Processing',
        shortExplanation: 'Schema parsing & safety verification',
        detailNote: 'Validates structured outputs, extracts citations, and handles fallbacks.',
        iconKey: 'check'
      },
      {
        id: 'llm-6',
        title: 'Frontend Output',
        shortExplanation: 'Streamed UI & interactive insights',
        detailNote: 'Renders clean formatted responses, sources, and follow-up actions.',
        iconKey: 'sparkles'
      }
    ]
  }
];
