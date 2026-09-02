import type { Project } from '@/types/project';

export const projects: Project[] = [
  {
    slug: 'marketplace-literacy-ibitf',
    title: 'Marketplace Literacy — IBITF',
    description:
      'Grassroots Financial & Consumer Literacy Platform serving Self-Help Group (SHG) members across Chhattisgarh.',
    longDescription:
      'A production-grade React 19 + Vite application delivering financial-literacy tooling to SHG members statewide. Features high-performance data tables, geographic visualizations, and automated reporting.',
    category: 'Full-Stack',
    status: 'In Progress',
    featured: true,
    tech: [
      'React 19',
      'Vite',
      'TypeScript',
      'TanStack React Table',
      'Leaflet',
      'React Leaflet',
      'Turf.js',
      'jsPDF',
      'AutoTable',
    ],
    github: 'https://github.com/VedSahu',
    highlights: [
      'Architected production React 19 + Vite application from scratch for SHG members statewide',
      'Engineered high-performance data tables with TanStack React Table — filter, sort, and paginate large participant/location datasets without UI lag',
      'Implemented district- and state-level geographic visualizations (Leaflet, React Leaflet, Turf.js)',
      'Automated XLSX/PDF (jsPDF + AutoTable) reporting, cutting manual report-building effort',
    ],
    overview:
      'A financial-literacy platform empowering Self-Help Group members across Chhattisgarh with interactive tools, data-driven insights, and automated reporting.',
    problem:
      'SHG members needed accessible financial-literacy tooling with the ability to handle large participant and location datasets efficiently.',
    solution:
      'Built a React 19 + Vite SPA with TanStack React Table for performant data handling, Leaflet-based geographic visualizations, and jsPDF/AutoTable for automated report generation.',
    challenges:
      'Sustaining UI performance on large, unbounded participant/location datasets required careful table virtualization and state management strategies.',
    results:
      'Delivered a production platform enabling statewide financial-literacy outreach with significantly reduced manual report-building effort.',
  },

  {
    slug: 'fln-samagra-shiksha',
    title: 'Foundational Literacy & Numeracy (FLN)',
    description:
      'FLN monitoring platform tracking teacher training and program progress across schools statewide for Samagra Shiksha, Government of Chhattisgarh.',
    longDescription:
      'A React 18 monitoring platform architected from scratch to track teacher training and FLN program progress across schools statewide. Leverages table virtualization, state management, and real-time analytics dashboards.',
    category: 'Frontend',
    status: 'Completed',
    featured: true,
    tech: [
      'React 18',
      'TypeScript',
      'Redux Toolkit',
      'React Redux',
      'TanStack React Virtual',
      'Material React Table',
      'TanStack React Table',
      'ECharts',
      'Chart.js',
      'Recharts',
    ],
    github: 'https://github.com/VedSahu',
    highlights: [
      'Architected FLN monitoring platform from scratch in React 18 for teacher training and program progress across schools',
      'Engineered table virtualization (TanStack React Virtual) across Material React Table and TanStack React Table for performant rendering on large datasets',
      'Directed state architecture with Redux Toolkit/React Redux across multiple dashboards',
      'Delivered real-time analytics via ECharts, Chart.js, and Recharts for statewide progress-tracking',
    ],
    overview:
      'A full monitoring platform for the Foundational Literacy and Numeracy initiative under Samagra Shiksha, enabling statewide visibility into teacher training and program outcomes.',
    problem:
      'The education department needed a scalable monitoring solution to track teacher training progress and FLN outcomes across thousands of schools statewide.',
    solution:
      'React 18 SPA with Redux Toolkit for state management, TanStack React Virtual for performant large-dataset rendering, and ECharts/Chart.js/Recharts for real-time analytics dashboards.',
    challenges:
      'Sustaining performant rendering across multiple dashboards with high-volume datasets required table virtualization and careful state management across Redux slices.',
    results:
      'Enabled statewide progress-tracking with real-time analytics dashboards adopted by education stakeholders across Chhattisgarh.',
  },

  {
    slug: 'samagra-shiksha-vsk',
    title: 'Samagra Shiksha & VSK Platforms',
    description:
      'Statewide digital education platforms and ICT-lab tracking infrastructure for Samagra Shiksha & Vidya Samiksha Kendra, Government of Chhattisgarh.',
    longDescription:
      'Interactive React.js UI components and REST API integrations powering statewide digital education platforms and ICT-lab tracking. Delivered data-driven monitoring views for stakeholder evaluation and policy decisions.',
    category: 'Full-Stack',
    status: 'Completed',
    featured: true,
    tech: [
      'React.js',
      'REST APIs',
      'JavaScript',
      'HTML',
      'CSS',
    ],
    github: 'https://github.com/VedSahu',
    highlights: [
      'Built interactive React.js UI components and REST API integrations for statewide digital education platforms',
      'Developed ICT-lab tracking infrastructure for program monitoring',
      'Delivered data-driven monitoring views enabling stakeholders to evaluate program implementation',
      'Guided policy decisions through actionable, data-backed insights',
    ],
    overview:
      'A suite of React.js-powered platforms for Samagra Shiksha and Vidya Samiksha Kendra, providing interactive dashboards and ICT-lab tracking for Chhattisgarh\'s education ecosystem.',
    problem:
      'The education department needed modern web interfaces to monitor program implementation across the state and guide data-informed policy decisions.',
    solution:
      'Built React.js UI components with REST API integrations for interactive monitoring views, ICT-lab tracking, and stakeholder-facing dashboards.',
    challenges:
      'Integrating with multiple existing government data systems while maintaining a consistent, accessible UI across different platform requirements.',
    results:
      'Delivered production monitoring views adopted by stakeholders to evaluate program implementation and guide statewide policy decisions.',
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
