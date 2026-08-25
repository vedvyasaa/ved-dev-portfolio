export type ProjectCategory =
  | 'Frontend'
  | 'Full-Stack'
  | 'Backend'
  | 'AI'
  | 'Open Source';

export type ProjectStatus = 'Completed' | 'In Progress' | 'Archived';

export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  tech: string[];
  github?: string;
  live?: string;
  image?: string;
  highlights: string[];
  overview?: string;
  problem?: string;
  solution?: string;
  challenges?: string;
  results?: string;
}
