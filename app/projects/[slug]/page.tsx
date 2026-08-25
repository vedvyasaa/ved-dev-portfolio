import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { FadeIn } from '@/Components/animations/FadeIn';
import { Badge } from '@/Components/ui/Badge';
import { getProjectBySlug, getProjectSlugs } from '@/data/projects';
import { siteConfig } from '@/config/site';

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/projects/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} | ${siteConfig.shortName}`,
      description: project.description,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: PageProps<'/projects/[slug]'>) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const sections = [
    { label: 'Overview', content: project.overview },
    { label: 'Problem', content: project.problem },
    { label: 'Solution', content: project.solution },
    { label: 'Challenges', content: project.challenges },
    { label: 'Results', content: project.results },
  ].filter((s) => Boolean(s.content));

  return (
    <>
      {/* Back nav */}
      <div className="container pt-8">
        <FadeIn>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm transition-colors hover:text-[var(--text-primary)]"
            style={{ color: 'var(--text-secondary)' }}
          >
            <ArrowLeft size={15} />
            All projects
          </Link>
        </FadeIn>
      </div>

      {/* Hero */}
      <section
        className="relative pt-10 pb-16 overflow-hidden"
        style={{ background: 'var(--gradient-subtle)' }}
      >
        <div className="absolute inset-0 hero-grid opacity-15 pointer-events-none" aria-hidden />
        <div className="container relative z-10 max-w-4xl">
          <FadeIn>
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge
                variant={
                  project.category === 'AI'
                    ? 'warning'
                    : project.category === 'Full-Stack'
                    ? 'accent'
                    : project.category === 'Frontend'
                    ? 'success'
                    : 'default'
                }
              >
                {project.category}
              </Badge>
              {project.status !== 'Completed' && (
                <Badge variant="muted">{project.status}</Badge>
              )}
            </div>

            <h1
              className="font-bold mb-6 text-balance"
              style={{ color: 'var(--text-primary)' }}
            >
              {project.title}
            </h1>
            <p
              className="text-lg md:text-xl leading-relaxed max-w-2xl"
              style={{ color: 'var(--text-secondary)' }}
            >
              {project.description}
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  id={`cs-github-${project.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all hover:opacity-90 active:scale-95"
                  style={{ background: 'var(--accent)', color: '#fff' }}
                >
                  <span className="text-xs font-semibold">GH</span>
                  View on GitHub
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  id={`cs-live-${project.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all"
                  style={{
                    border: '1px solid var(--border)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <ExternalLink size={15} />
                  Live Demo
                </a>
              )}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Case study body */}
      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-[1fr_280px] gap-12 max-w-5xl">
            {/* Main content */}
            <div className="flex flex-col gap-10">
              {/* Image placeholder */}
              <FadeIn>
                <div
                  className="w-full h-64 md:h-80 rounded-xl flex items-center justify-center"
                  style={{
                    background: 'var(--bg-tertiary)',
                    border: '1px solid var(--border)',
                    backgroundImage:
                      'linear-gradient(var(--border-subtle) 1px, transparent 1px), linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                  }}
                >
                  <span className="text-6xl opacity-20" aria-hidden>
                    {project.category === 'AI'
                      ? '🤖'
                      : project.category === 'Frontend'
                      ? '⚡'
                      : project.category === 'Backend'
                      ? '⚙️'
                      : '🚀'}
                  </span>
                </div>
              </FadeIn>

              {/* Highlights */}
              {project.highlights.length > 0 && (
                <FadeIn delay={0.1}>
                  <h2
                    className="font-bold mb-4"
                    style={{ color: 'var(--text-primary)', fontSize: '1.25rem' }}
                  >
                    Key Features
                  </h2>
                  <ul className="flex flex-col gap-3">
                    {project.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <span
                          className="mt-0.5 text-xs"
                          style={{ color: 'var(--success)' }}
                        >
                          ✓
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </FadeIn>
              )}

              {/* Case study sections */}
              {sections.map(({ label, content }, idx) => (
                <FadeIn key={label} delay={0.1 * (idx + 2)}>
                  <h2
                    className="font-bold mb-3"
                    style={{ color: 'var(--text-primary)', fontSize: '1.25rem' }}
                  >
                    {label}
                  </h2>
                  <p
                    className="leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {content}
                  </p>
                </FadeIn>
              ))}
            </div>

            {/* Sidebar */}
            <aside>
              <FadeIn direction="right" delay={0.2}>
                <div
                  className="card p-5 sticky top-[calc(var(--nav-height)+1.5rem)]"
                  style={{ background: 'var(--bg-card)' }}
                >
                  <h3
                    className="font-semibold text-sm mb-4"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-1 rounded text-xs font-medium"
                        style={{
                          background: 'var(--bg-secondary)',
                          color: 'var(--text-secondary)',
                          border: '1px solid var(--border)',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div
                    className="pt-4 flex flex-col gap-2"
                    style={{ borderTop: '1px solid var(--border)' }}
                  >
                    <div className="flex justify-between text-xs">
                      <span style={{ color: 'var(--text-muted)' }}>Category</span>
                      <span style={{ color: 'var(--text-secondary)' }}>{project.category}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span style={{ color: 'var(--text-muted)' }}>Status</span>
                      <span style={{ color: 'var(--text-secondary)' }}>{project.status}</span>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
