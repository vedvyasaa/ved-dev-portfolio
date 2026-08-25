import type { Metadata } from 'next';
import { SectionHeader } from '@/Components/ui/SectionHeader';
import { FadeIn, StaggerContainer, StaggerItem } from '@/Components/animations/FadeIn';
import { labProjects } from '@/data/lab';
import { siteConfig } from '@/config/site';
import type { LabStatus } from '@/types';

export const metadata: Metadata = {
  title: 'Lab',
  description: `Engineering experiments by ${siteConfig.name} — AI applications, frontend experiments, and developer tooling.`,
};

const statusConfig: Record<LabStatus, { class: string }> = {
  Exploring: { class: 'status-exploring' },
  Building: { class: 'status-building' },
  Completed: { class: 'status-completed' },
};

const categories = ['All', 'AI', 'Frontend', 'Backend', 'Database', 'Experiment'];

export default function LabPage() {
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
              Engineering Lab
            </span>
            <h1
              className="font-bold mb-6 max-w-2xl text-balance"
              style={{ color: 'var(--text-primary)' }}
            >
              Experiments &{' '}
              <span className="gradient-text">side projects</span>
            </h1>
            <p
              className="text-lg leading-relaxed max-w-xl"
              style={{ color: 'var(--text-secondary)' }}
            >
              Where I explore ideas outside of my main work — AI pipelines, developer tools,
              and experiments that might become real products.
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
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Grid */}
      <section className="section">
        <div className="container">
          <FadeIn className="mb-10">
            <SectionHeader
              eyebrow={`${labProjects.length} projects`}
              title="All experiments"
            />
          </FadeIn>

          <StaggerContainer
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            staggerDelay={0.08}
          >
            {labProjects.map((lab) => {
              const status = statusConfig[lab.status];
              return (
                <StaggerItem key={lab.id}>
                  <div
                    className="card flex h-full flex-col gap-5 p-6 sm:p-7"
                    style={{ background: 'var(--bg-card)' }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3
                        className="font-semibold leading-snug"
                        style={{ color: 'var(--text-primary)', fontSize: '1rem' }}
                      >
                        {lab.title}
                      </h3>
                      <span className={`badge ${status.class} text-xs flex-shrink-0`}>
                        {lab.status}
                      </span>
                    </div>

                    <p
                      className="text-sm leading-relaxed flex-1"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {lab.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {lab.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded text-xs font-medium"
                          style={{
                            background: 'var(--bg-secondary)',
                            color: 'var(--text-muted)',
                            border: '1px solid var(--border-subtle)',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div
                      className="flex items-center justify-between pt-3"
                      style={{ borderTop: '1px solid var(--border-subtle)' }}
                    >
                      <span
                        className="text-xs font-medium px-2 py-0.5 rounded"
                        style={{
                          background: 'var(--bg-secondary)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {lab.category}
                      </span>
                      {lab.github && (
                        <a
                          href={lab.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${lab.title} GitHub`}
                          className="flex items-center gap-1.5 text-xs transition-colors hover:text-[var(--text-primary)]"
                          style={{ color: 'var(--text-muted)' }}
                        >

                          Source
                        </a>
                      )}
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}
