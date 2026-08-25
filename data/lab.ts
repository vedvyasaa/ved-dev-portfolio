import type { LabProject } from '@/types';

export const labProjects: LabProject[] = [
  {
    id: 'lab-1',
    title: 'AI PDF Chat',
    description:
      'RAG-based application allowing natural language conversations with uploaded PDF documents using LangChain and ChromaDB.',
    tech: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'OpenAI API', 'Next.js'],
    status: 'Building',
    category: 'AI',
    github: 'https://github.com/VedSahu',
  },
  {
    id: 'lab-2',
    title: 'LLM API Gateway',
    description:
      'A unified FastAPI service routing requests to multiple LLM providers with caching, rate limiting, and token cost tracking.',
    tech: ['Python', 'FastAPI', 'Redis', 'OpenAI API', 'Anthropic', 'Docker'],
    status: 'Building',
    category: 'AI',
    github: 'https://github.com/VedSahu',
  },
  {
    id: 'lab-3',
    title: 'React Component Playground',
    description:
      'An interactive sandbox for experimenting with complex React patterns: compound components, render props, and advanced hooks.',
    tech: ['React', 'TypeScript', 'Vite', 'Vitest'],
    status: 'Completed',
    category: 'Frontend',
    github: 'https://github.com/VedSahu',
  },
  {
    id: 'lab-4',
    title: 'RAG Document Intelligence',
    description:
      'Exploring advanced RAG architectures: hybrid search (BM25 + vector), re-ranking, and multi-step retrieval chains.',
    tech: ['Python', 'LangChain', 'Weaviate', 'FastAPI', 'Cohere'],
    status: 'Exploring',
    category: 'AI',
    github: 'https://github.com/VedSahu',
  },
  {
    id: 'lab-5',
    title: 'Realtime Collaboration Engine',
    description:
      'WebSocket-powered real-time collaboration features: shared cursors, operational transforms, and conflict resolution.',
    tech: ['Node.js', 'Socket.io', 'Redis', 'React'],
    status: 'Exploring',
    category: 'Backend',
    github: 'https://github.com/VedSahu',
  },
  {
    id: 'lab-6',
    title: 'Design System CLI',
    description:
      'A CLI tool for scaffolding consistent component libraries with pre-configured testing, Storybook, and TypeScript setup.',
    tech: ['Node.js', 'TypeScript', 'Commander.js', 'Plop'],
    status: 'Completed',
    category: 'Frontend',
    github: 'https://github.com/VedSahu',
  },
];
