import Link from 'next/link';
import { ExternalLink } from 'lucide-react';

import { Badge } from '@/Components/ui/Badge';
import type { Project } from '@/types/project';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export function ProjectCard({
  project,
  className,
}: ProjectCardProps) {
  const categoryColorMap: Record<string, string> = {
    'Full-Stack': 'accent',
    Frontend: 'success',
    Backend: 'muted',
    AI: 'warning',
    'Open Source': 'default',
  };

  const badgeVariant = (categoryColorMap[project.category] ??
    'default') as
    | 'accent'
    | 'success'
    | 'muted'
    | 'warning'
    | 'default';

  return (
    <article
      className={cn('card group flex flex-col', className)}
      aria-label={`Project: ${project.title}`}
    >
      {/* Image placeholder */}
      <div
        className="relative h-44 flex-shrink-0 overflow-hidden rounded-t-[calc(var(--radius-lg)-1px)]"
        style={{ background: 'var(--bg-tertiary)' }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: 'var(--gradient-card)',
            backgroundSize: '40px 40px',
            backgroundImage:
              'linear-gradient(var(--border-subtle) 1px, transparent 1px), linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)',
          }}
        >
          <span
            className="text-5xl opacity-20 transition-opacity duration-300 group-hover:opacity-40"
            aria-hidden="true"
          >
            {project.category === 'AI'
              ? '🤖'
              : project.category === 'Frontend'
                ? '⚡'
                : project.category === 'Backend'
                  ? '⚙️'
                  : '🚀'}
          </span>
        </div>

        {/* Status badge */}
        {project.status !== 'Completed' && (
          <span
            className="badge absolute right-3 top-3 text-xs"
            style={{
              background: 'var(--bg-secondary)',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border)',
            }}
          >
            {project.status}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-5 p-6 sm:p-7">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h3
              className="text-lg font-bold tracking-tight transition-colors duration-200 group-hover:text-[var(--accent)]"
              style={{ color: 'var(--text-primary)' }}
            >
              {project.title}
            </h3>

            <Badge variant={badgeVariant}>
              {project.category}
            </Badge>
          </div>

          {/* External links */}
          <div className="mt-0.5 flex flex-shrink-0 items-center gap-1">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="flex h-8 w-8 items-center justify-center rounded-md transition-all duration-200 hover:bg-[var(--bg-tertiary)]"
                style={{ color: 'var(--text-muted)' }}
              >
                <span className="text-xs font-semibold">
                  GH
                </span>
              </a>
            )}

            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="flex h-8 w-8 items-center justify-center rounded-md transition-all duration-200 hover:bg-[var(--bg-tertiary)]"
                style={{ color: 'var(--text-muted)' }}
              >
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p
          className="flex-1 text-sm leading-relaxed md:text-base"
          style={{ color: 'var(--text-secondary)' }}
        >
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 pt-2">
          {project.tech.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded px-2 py-0.5 text-xs font-medium"
              style={{
                background: 'var(--bg-secondary)',
                color: 'var(--text-muted)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {tech}
            </span>
          ))}

          {project.tech.length > 5 && (
            <span
              className="rounded px-2 py-0.5 text-xs"
              style={{ color: 'var(--text-muted)' }}
            >
              +{project.tech.length - 5}
            </span>
          )}
        </div>

        {/* View case study */}
        <Link
          href={`/projects/${project.slug}`}
          className="mt-auto flex items-center gap-1.5 pt-4 text-sm font-semibold transition-all duration-200 hover:gap-2.5"
          style={{ color: 'var(--accent)' }}
          aria-label={`View ${project.title} case study`}
        >
          View case study →
        </Link>
      </div>
    </article>
  );
}