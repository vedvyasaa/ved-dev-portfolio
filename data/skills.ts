import type { SkillGroup } from '@/types';

export const skills: SkillGroup[] = [
  {
    category: 'Frontend',
    icon: '⚡',
    skills: [
      { name: 'React', level: 'core' },
      { name: 'Next.js', level: 'core' },
      { name: 'TypeScript', level: 'core' },
      { name: 'JavaScript (ES2024)', level: 'core' },
      { name: 'Tailwind CSS', level: 'core' },
      { name: 'MUI / Radix UI', level: 'proficient' },
      { name: 'HTML5 / CSS3', level: 'core' },
      { name: 'Motion / Framer', level: 'proficient' },
    ],
  },
  {
    category: 'Backend',
    icon: '🔧',
    skills: [
      { name: 'Node.js', level: 'core' },
      { name: 'NestJS', level: 'core' },
      { name: 'Express.js', level: 'core' },
      { name: 'REST APIs', level: 'core' },
      { name: 'WebSockets', level: 'proficient' },
      { name: 'GraphQL', level: 'proficient' },
    ],
  },
  {
    category: 'Database',
    icon: '🗄️',
    skills: [
      { name: 'PostgreSQL', level: 'core' },
      { name: 'MongoDB', level: 'core' },
      { name: 'Redis', level: 'proficient' },
      { name: 'TypeORM / Mongoose', level: 'proficient' },
    ],
  },
  {
    category: 'Tools & Infra',
    icon: '🛠️',
    skills: [
      { name: 'Git / GitHub', level: 'core' },
      { name: 'Docker', level: 'proficient' },
      { name: 'Vercel / Railway', level: 'proficient' },
      { name: 'Postman', level: 'core' },
      { name: 'Figma', level: 'proficient' },
      { name: 'Linux CLI', level: 'proficient' },
    ],
  },
  {
    category: 'AI Engineering',
    icon: '🤖',
    skills: [
      { name: 'Python', level: 'learning' },
      { name: 'FastAPI', level: 'learning' },
      { name: 'LangChain', level: 'learning' },
      { name: 'RAG Pipelines', level: 'learning' },
      { name: 'OpenAI API', level: 'proficient' },
      { name: 'ChromaDB / Vector DBs', level: 'learning' },
    ],
  },
];
