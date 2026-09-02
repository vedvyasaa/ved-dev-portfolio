import type { Metadata } from 'next';
import { SectionHeader } from '@/Components/ui/SectionHeader';
import { ProjectCard } from '@/Components/projects/ProjectCard';
import { FadeIn, StaggerContainer, StaggerItem } from '@/Components/animations/FadeIn';
import { projects } from '@/data/projects';
import { siteConfig } from '@/config/site';
import type { ProjectCategory } from '@/types/project';

export const metadata: Metadata = {
  title: 'Projects',
  description: `Projects by ${siteConfig.name} — full-stack apps, React dashboards, AI applications, and more.`,
};

const categories: (ProjectCategory | 'All')[] = [
  'All',
  'Full-Stack',
  'Frontend',
  'Backend',
  'AI',
];

export default function ProjectsPage() {
  return (
    <>
      {/* Header */}
      <section
        className="relative py-20 md:py-28 overflow-hidden"
        style={{ background: 'var(--gradient-subtle)' }}
      >
        <div className="absolute inset-0 hero-grid opacity-20 pointer-events-none" aria-hidden />
        <div className="container relative z-10">
          <FadeIn>
            <span
              className="inline-block text-xs font-semibold uppercase tracking-widest mb-6"
              style={{ color: 'var(--accent)' }}
            >
              Portfolio
            </span>
            <h1
              className="font-bold mb-6 max-w-2xl text-balance"
              style={{ color: 'var(--text-primary)' }}
            >
              Things I have built
            </h1>
            <p
              className="text-lg leading-relaxed max-w-xl"
              style={{ color: 'var(--text-secondary)' }}
            >
              From enterprise dashboards to AI applications — a collection of projects
              that demonstrate my range as a software engineer.
            </p>

            <div className="flex flex-wrap gap-2 mt-8">
              {categories.map((cat) => (
                <span
                  key={cat}
                  className="px-3 py-1.5 rounded-md text-xs font-medium"
                  style={{
                    background: cat === 'All' ? 'var(--accent-dim)' : 'var(--bg-tertiary)',
                    color: cat === 'All' ? 'var(--accent)' : 'var(--text-secondary)',
                    border: `1px solid ${cat === 'All' ? 'var(--border-accent)' : 'var(--border)'}`,
                  }}
                >
                  {cat}
                  {cat !== 'All' && (
                    <span className="ml-1.5 opacity-60">
                      ({projects.filter((p) => p.category === cat).length})
                    </span>
                  )}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Grid */}
      <section className="section">
        <div className="container">
          <StaggerContainer
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            staggerDelay={0.06}
          >
            {projects.map((project) => (
              <StaggerItem key={project.slug}>
                <ProjectCard project={project} className="h-full" />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}
