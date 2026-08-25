import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/Components/ui/SectionHeader';
import { FadeIn, StaggerContainer, StaggerItem } from '@/Components/animations/FadeIn';
import { labProjects } from '@/data/lab';
import type { LabStatus } from '@/types';

const statusConfig: Record<LabStatus, { class: string; label: string }> = {
  Exploring: { class: 'status-exploring', label: '🔍 Exploring' },
  Building:  { class: 'status-building',  label: '⚙️ Building' },
  Completed: { class: 'status-completed', label: '✅ Completed' },
};

export function LabSection() {
  const featured = labProjects.slice(0, 4);

  return (
    <section className="section" aria-labelledby="lab-heading">
      <div className="container">
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <SectionHeader
              eyebrow="AI Lab"
              title="Engineering experiments"
              description="Where I explore ideas outside of work — AI pipelines, frontend experiments, and developer tooling."
            />
            <Link
              href="/lab"
              id="view-all-lab"
              className="inline-flex items-center gap-1.5 text-sm font-medium flex-shrink-0 transition-colors hover:text-[var(--text-primary)]"
              style={{ color: 'var(--accent)' }}
            >
              See all
              <ArrowRight size={15} />
            </Link>
          </div>
        </FadeIn>

        <StaggerContainer
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
          staggerDelay={0.1}
        >
          {featured.map((lab) => {
            const status = statusConfig[lab.status];
            return (
              <StaggerItem key={lab.id}>
                <div
                  className="card p-5 flex flex-col gap-4 h-full"
                  style={{ background: 'var(--bg-card)' }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3
                      className="font-semibold text-sm leading-snug"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {lab.title}
                    </h3>
                    <span className={`badge ${status.class} text-xs flex-shrink-0`}>
                      {lab.status}
                    </span>
                  </div>

                  <p
                    className="text-xs leading-relaxed flex-1"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {lab.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {lab.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="text-xs px-1.5 py-0.5 rounded"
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
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
