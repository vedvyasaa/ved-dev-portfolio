import { cn } from '@/lib/utils';
import type { Experience } from '@/types/experience';
import { Badge } from '@/Components/ui/Badge';
import { StaggerContainer, StaggerItem } from '@/Components/animations/FadeIn';

interface ExperienceTimelineProps {
  experiences: Experience[];
  compact?: boolean;
}

export function ExperienceTimeline({ experiences, compact = false }: ExperienceTimelineProps) {
  return (
    <StaggerContainer
      className={cn('flex flex-col', compact ? 'gap-6' : 'gap-10')}
      staggerDelay={0.12}
    >
      {experiences.map((exp) => (
        <StaggerItem key={exp.id}>
          <div className="relative flex gap-5 md:gap-8">
            {/* Left: dot + line */}
            <div className="relative flex flex-col items-center flex-shrink-0 w-5">
              <span className="timeline-dot mt-1.5" />
              <span className="flex-1 w-px mt-2" style={{ background: 'var(--border)' }} />
            </div>

            {/* Right: content */}
            <div
              className="card flex-1 p-6 sm:p-7 mb-2"
              style={{ background: 'var(--bg-card)' }}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                <div>
                  <h3
                    className="font-semibold text-base"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    {exp.companyUrl ? (
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium transition-colors hover:text-[var(--accent)]"
                        style={{ color: 'var(--accent)' }}
                      >
                        {exp.company}
                      </a>
                    ) : (
                      <span
                        className="text-sm font-medium"
                        style={{ color: 'var(--accent)' }}
                      >
                        {exp.company}
                      </span>
                    )}
                    <span style={{ color: 'var(--border)' }}>·</span>
                    <Badge variant="muted">{exp.type}</Badge>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <div className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                    {exp.startDate} — {exp.endDate}
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {exp.location}
                  </div>
                </div>
              </div>

              <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                {exp.description}
              </p>

              {!compact && (
                <>
                  <ul className="flex flex-col gap-1.5 mb-4">
                    {exp.responsibilities.slice(0, 4).map((r, i) => (
                      <li
                        key={i}
                        className="flex gap-2 text-sm leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <span style={{ color: 'var(--accent)' }} className="mt-1 flex-shrink-0">
                          ›
                        </span>
                        {r}
                      </li>
                    ))}
                  </ul>

                  {exp.achievements.length > 0 && (
                    <div
                      className="rounded-lg p-3.5 mb-4"
                      style={{ background: 'var(--accent-dim)', border: '1px solid var(--border-accent)' }}
                    >
                      <p className="text-xs font-semibold mb-2" style={{ color: 'var(--accent)' }}>
                        Key Achievements
                      </p>
                      <ul className="flex flex-col gap-1">
                        {exp.achievements.map((a, i) => (
                          <li
                            key={i}
                            className="text-xs leading-relaxed flex gap-2"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            <span style={{ color: 'var(--success)' }}>✓</span>
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}

              {/* Tech */}
              <div className="flex flex-wrap gap-1.5">
                {exp.tech.slice(0, compact ? 5 : exp.tech.length).map((t) => (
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
                {compact && exp.tech.length > 5 && (
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    +{exp.tech.length - 5}
                  </span>
                )}
              </div>
            </div>
          </div>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
