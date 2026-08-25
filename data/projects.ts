import type { Project } from '@/types/project';

export const projects: Project[] = [
  {
    slug: 'analytics-dashboard',
    title: 'Analytics Dashboard',
    description:
      'A real-time data analytics dashboard with interactive charts, role-based access control, and live metric streaming.',
    longDescription:
      "Built for a SaaS product, this dashboard gives teams a bird's-eye view of key business metrics. It consumes WebSocket streams for live updates, integrates with a PostgreSQL backend, and uses MUI DataGrid for large tabular datasets.",
    category: 'Full-Stack',
    status: 'Completed',
    featured: true,
    tech: [
      'React',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Socket.io',
      'MUI',
      'Express.js',
    ],
    github: 'https://github.com/VedSahu',
    highlights: [
      'Real-time metric streaming via WebSocket',
      'Role-based access control with JWT auth',
      'Exportable reports (CSV/PDF)',
      'Responsive layout for desktop and tablet',
    ],
    overview:
      'A production-grade analytics dashboard delivering live KPIs, historical trends, and tabular data to cross-functional teams.',
    problem:
      'The client needed a unified view of business metrics spread across multiple systems, with real-time visibility for operations teams.',
    solution:
      'Unified data through a Node.js/Express API layer backed by PostgreSQL. React frontend with socket-based live updates and MUI components.',
    challenges:
      'Handling high-frequency WebSocket messages without degrading UI performance required careful memoization and batched state updates.',
    results:
      'Reduced time-to-insight for the operations team from hours to seconds. Adopted by 3 internal teams.',
  },

  {
    slug: 'task-management-api',
    title: 'Task Management API',
    description:
      'A robust RESTful API for a task management platform built with NestJS, PostgreSQL, and JWT authentication.',
    longDescription:
      'Designed and built a scalable NestJS API supporting multi-tenant task management. Includes user auth, workspace isolation, task CRUD, priority queues, and activity logging.',
    category: 'Backend',
    status: 'Completed',
    featured: true,
    tech: [
      'NestJS',
      'TypeScript',
      'PostgreSQL',
      'JWT',
      'Docker',
      'Swagger',
    ],
    github: 'https://github.com/VedSahu',
    highlights: [
      'Multi-tenant architecture with workspace isolation',
      'JWT-based authentication and role management',
      'Swagger/OpenAPI documentation',
      'Rate limiting and request validation',
    ],
    overview:
      'Production-ready REST API powering a collaborative task management product with multi-tenant support.',
    problem:
      'Needed a secure, documented, scalable API that could support multiple client applications without code duplication.',
    solution:
      'NestJS modules with dependency injection, TypeORM for PostgreSQL, Passport-JWT for auth, and class-validator for request validation.',
    challenges:
      'Implementing workspace-level data isolation without N+1 query problems required careful query builder usage and indexing strategy.',
    results:
      'API serves 500+ daily active users with sub-100ms median response time.',
  },

  {
    slug: 'ai-pdf-chat',
    title: 'AI PDF Chat',
    description:
      'A RAG-powered application that lets users upload PDFs and have natural language conversations with their documents.',
    longDescription:
      'Leverages LangChain and a vector database to chunk, embed, and retrieve document context. FastAPI backend serves the retrieval pipeline; Next.js frontend provides the chat interface.',
    category: 'AI',
    status: 'In Progress',
    featured: true,
    tech: [
      'Python',
      'FastAPI',
      'LangChain',
      'Next.js',
      'TypeScript',
      'ChromaDB',
      'OpenAI API',
    ],
    github: 'https://github.com/VedSahu',
    highlights: [
      'PDF parsing and semantic chunking pipeline',
      'Vector similarity search with ChromaDB',
      'Streaming chat responses via SSE',
      'Context-aware multi-turn conversations',
    ],
    overview:
      'An AI application that transforms static PDFs into interactive knowledge bases using Retrieval-Augmented Generation.',
    problem:
      'Users struggle to extract information from long PDFs. Keyword search is inadequate for semantic questions.',
    solution:
      'LangChain RAG pipeline: parse → chunk → embed → store in ChromaDB → retrieve context → generate answer with GPT-4.',
    challenges:
      'Optimizing chunk size and overlap for high retrieval accuracy across diverse document types.',
    results:
      'Achieved 85%+ answer accuracy on test document sets compared to 45% with naive search.',
  },

  {
    slug: 'e-commerce-platform',
    title: 'E-Commerce Platform',
    description:
      'A full-stack e-commerce application with product catalog, cart, checkout flow, and order management.',
    longDescription:
      'Complete online storefront built with Next.js App Router and a Node.js/Express backend. Includes product search, category filtering, cart management, and a mock payment gateway.',
    category: 'Full-Stack',
    status: 'Completed',
    featured: true,
    tech: [
      'Next.js',
      'TypeScript',
      'Node.js',
      'MongoDB',
      'Express.js',
      'Tailwind CSS',
    ],
    github: 'https://github.com/VedSahu',
    highlights: [
      'Server-side rendering for product pages (SEO)',
      'Optimistic UI updates for cart operations',
      'Admin dashboard for inventory management',
      'Mobile-first responsive design',
    ],
    overview:
      'A production-ready e-commerce storefront with SSR product pages and a full order lifecycle.',
    problem:
      "Client needed a custom storefront with better SEO than their existing platform.",
    solution:
      'Next.js SSR/SSG for product pages. MongoDB for flexible product schema. JWT cart persistence.',
    challenges:
      'Managing cart state across server and client components in App Router required a hybrid approach.',
    results:
      'Lighthouse performance score of 95+. 40% improvement in organic search traffic post-launch.',
  },

  {
    slug: 'portfolio-website',
    title: 'Developer Portfolio',
    description:
      'A modern, animated developer portfolio built with Next.js 16, Tailwind CSS 4, and Motion.',
    longDescription:
      'A modern developer portfolio built with Next.js App Router, TypeScript, Tailwind CSS v4, and Motion. Dark-first design with smooth animations, accessibility, and strong SEO.',
    category: 'Frontend',
    status: 'Completed',
    featured: false,
    tech: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Motion',
      'React Hook Form',
      'Zod',
    ],
    github: 'https://github.com/VedSahu',
    highlights: [
      'Dark/light theme with system preference detection',
      'Smooth scroll-triggered animations',
      'Fully accessible (WCAG AA)',
      'Lighthouse score 95+',
    ],
    overview:
      'A premium developer portfolio showcasing projects, experience, and AI experiments.',
    problem:
      'Needed a professional online presence that reflects real engineering craft.',
    solution:
      'Next.js App Router, Server Components by default, and Motion for animations.',
    challenges:
      'Balancing animation richness with performance and reduced-motion accessibility.',
    results:
      'Fully responsive, accessible, and performant across all device sizes.',
  },

  {
    slug: 'llm-api-gateway',
    title: 'LLM API Gateway',
    description:
      'A FastAPI service that provides a unified interface to multiple LLM providers with caching, rate limiting, and cost tracking.',
    longDescription:
      'Proxy service abstracting OpenAI, Anthropic, and Cohere behind a single API. Adds response caching, per-user rate limiting, token-based cost estimation, and structured logging.',
    category: 'AI',
    status: 'In Progress',
    featured: false,
    tech: [
      'Python',
      'FastAPI',
      'Redis',
      'PostgreSQL',
      'Docker',
      'OpenAI API',
    ],
    github: 'https://github.com/VedSahu',
    highlights: [
      'Multi-provider LLM routing with fallback',
      'Semantic response caching via Redis',
      'Cost and token usage tracking per user',
      'OpenAPI-compatible interface',
    ],
    overview:
      'A production-ready LLM gateway abstracting provider complexity and adding cross-cutting concerns.',
    problem:
      'Switching LLM providers requires code changes across multiple services.',
    solution:
      'FastAPI proxy with provider-agnostic request/response schema and pluggable provider adapters.',
    challenges:
      'Implementing semantic caching without degrading response quality for nuanced prompts.',
    results:
      'Reduced LLM API costs by ~30% through cache hits on repeated queries.',
  },
];

export const featuredProjects = projects.filter(
  (project) => project.featured
);

export function getProjectBySlug(
  slug: string
): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}