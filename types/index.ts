export * from './project';
export * from './experience';

export interface SkillItem {
  name: string;
  level?: 'core' | 'proficient' | 'learning';
}

export interface SkillGroup {
  category: string;
  icon: string;
  skills: SkillItem[];
}

export type LabStatus = 'Exploring' | 'Building' | 'Completed';

export interface LabProject {
  id: string;
  title: string;
  description: string;
  tech: string[];
  status: LabStatus;
  category: 'AI' | 'Frontend' | 'Backend' | 'Database' | 'Experiment';
  github?: string;
  link?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
}
