export interface Experience {
  id: string;
  company: string;
  companyUrl?: string;
  role: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship' | 'Freelance';
  startDate: string;
  endDate: string | 'Present';
  location: string;
  description: string;
  responsibilities: string[];
  tech: string[];
  achievements: string[];
}
