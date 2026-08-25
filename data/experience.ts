import type { Experience } from '@/types/experience';

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    company: 'Technovert',
    companyUrl: 'https://technovert.com',
    role: 'Software Engineer — React.js',
    type: 'Full-time',
    startDate: 'Jan 2023',
    endDate: 'Present',
    location: 'Remote',
    description:
      'Building and maintaining scalable React-based web applications for enterprise clients. Work across the full stack from UI components to REST API design and database queries.',
    responsibilities: [
      'Developed reusable component libraries in React + TypeScript used across 3+ client projects',
      'Architected and built a real-time analytics dashboard with WebSocket-powered live data streaming',
      'Designed and implemented RESTful APIs using Node.js/Express and NestJS',
      'Collaborated with UI/UX designers to translate Figma designs into pixel-perfect, accessible components',
      'Reviewed pull requests, participated in sprint planning, and maintained technical documentation',
      'Optimized PostgreSQL queries reducing average API response time by 40%',
    ],
    tech: ['React', 'TypeScript', 'Next.js', 'Node.js', 'NestJS', 'PostgreSQL', 'MongoDB', 'MUI', 'Tailwind CSS'],
    achievements: [
      'Led frontend development for a flagship product used by 500+ daily active users',
      'Reduced bundle size by 35% through lazy loading and code splitting strategies',
      'Implemented CI/CD pipeline that cut deployment time from 30 minutes to under 5 minutes',
    ],
  },
  {
    id: 'exp-2',
    company: 'Freelance',
    role: 'Full-Stack Developer',
    type: 'Freelance',
    startDate: 'Jun 2022',
    endDate: 'Dec 2022',
    location: 'Remote',
    description:
      'Delivered end-to-end web applications for small businesses and startups. Managed client communication, requirements gathering, and delivery independently.',
    responsibilities: [
      'Built 4 full-stack web applications for clients across e-commerce, education, and logistics domains',
      'Implemented authentication systems using JWT and session-based auth',
      'Set up MongoDB databases with proper indexing and data modeling',
      'Deployed applications on Vercel, Railway, and AWS EC2 with custom domain configuration',
    ],
    tech: ['React', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Vercel'],
    achievements: [
      'Successfully delivered all 4 projects on time and within scope',
      'Maintained 5-star client satisfaction rating across all engagements',
      'Built a reusable project starter template reducing setup time for new projects by 60%',
    ],
  },
];
