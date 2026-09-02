import type { SkillGroup } from '@/types';

export const skills: SkillGroup[] = [
  {
    category: 'Frontend',
    icon: '⚡',
    skills: [
      { name: 'React.js (18/19)', level: 'core' },
      { name: 'JavaScript (ES6+)', level: 'core' },
      { name: 'HTML5', level: 'core' },
      { name: 'CSS3', level: 'core' },
      { name: 'Material UI', level: 'core' },
      { name: 'Ant Design', level: 'proficient' },
      { name: 'React Router DOM', level: 'core' },
      { name: 'Redux Toolkit', level: 'core' },
      { name: 'Context API', level: 'core' },
      { name: 'Component Lifecycle', level: 'core' },
      { name: 'UI Virtualization', level: 'proficient' },
      { name: 'Performance Optimization', level: 'proficient' },
    ],
  },
  {
    category: 'Backend & DB',
    icon: '🔧',
    skills: [
      { name: 'REST API Design', level: 'core' },
      { name: 'Axios', level: 'core' },
      { name: 'Node.js', level: 'core' },
      { name: 'Express.js', level: 'core' },
      { name: 'MVC Architecture', level: 'core' },
      { name: 'MongoDB', level: 'proficient' },
      { name: 'PostgreSQL', level: 'proficient' },
      { name: 'MySQL', level: 'proficient' },
    ],
  },
  {
    category: 'Tools & Build',
    icon: '🛠️',
    skills: [
      { name: 'Git', level: 'core' },
      { name: 'GitHub', level: 'core' },
      { name: 'Postman', level: 'core' },
      { name: 'Vite', level: 'core' },
      { name: 'Figma', level: 'proficient' },
    ],
  },
];
