import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/Components/ui/SectionHeader';
import { ProjectCard } from './ProjectCard';
import { StaggerContainer, StaggerItem } from '@/Components/animations/FadeIn';
import { FadeIn } from '@/Components/animations/FadeIn';
import { featuredProjects } from '@/data/projects';

export function FeaturedProjects() {
  return (
    <section
      className="section"
      style={{ background: 'var(--bg-secondary)' }}
      aria-labelledby="featured-projects-heading"
    >
      <div className="container">
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <SectionHeader
              eyebrow="Work"
              title="Featured Projects"
              description="A selection of projects I've built — from enterprise dashboards to AI applications."
            />
            <Link
              href="/projects"
              id="view-all-projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium flex-shrink-0 transition-colors hover:text-[var(--text-primary)]"
              style={{ color: 'var(--accent)' }}
            >
              All projects
              <ArrowRight size={15} />
            </Link>
          </div>
        </FadeIn>

        <StaggerContainer
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          staggerDelay={0.08}
        >
          {featuredProjects.slice(0, 4).map((project) => (
            <StaggerItem key={project.slug}>
              <ProjectCard project={project} className="h-full" />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
