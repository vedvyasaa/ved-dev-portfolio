import { SectionHeader } from '@/Components/ui/SectionHeader';
import { FadeIn, StaggerContainer, StaggerItem } from '@/Components/animations/FadeIn';
import { skills } from '@/data/skills';
import { cn } from '@/lib/utils';

export function SkillsSection() {
  return (
    <section
      className="section"
      style={{ background: 'var(--bg-secondary)' }}
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <FadeIn className="mb-12">
          <SectionHeader
            eyebrow="Skills"
            title="Technologies I work with"
            description="A curated overview of my technical toolkit — from core skills to areas I'm actively learning."
          />
        </FadeIn>

        <StaggerContainer
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          staggerDelay={0.08}
        >
          {skills.map((group) => (
            <StaggerItem key={group.category}>
              <div className="card p-5 h-full" style={{ background: 'var(--bg-card)' }}>
                <div className="flex items-center gap-2.5 mb-4">
                  <span className="text-xl" role="img" aria-hidden>
                    {group.icon}
                  </span>
                  <h3
                    className="font-semibold text-sm"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const levelClass =
                      skill.level === 'core'
                        ? 'level-core'
                        : skill.level === 'proficient'
                        ? 'level-proficient'
                        : 'level-learning';

                    return (
                      <span
                        key={skill.name}
                        className={cn('badge', levelClass)}
                        title={
                          skill.level === 'core'
                            ? 'Core skill'
                            : skill.level === 'proficient'
                            ? 'Proficient'
                            : 'Learning'
                        }
                      >
                        {skill.name}
                      </span>
                    );
                  })}
                </div>

                {/* Legend */}
                <div
                  className="flex flex-wrap gap-3 mt-4 pt-3 text-xs"
                  style={{
                    borderTop: '1px solid var(--border-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full" style={{ background: 'var(--accent)' }} />
                    Core
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full" style={{ background: 'var(--success)' }} />
                    Proficient
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full" style={{ background: 'var(--warning)' }} />
                    Learning
                  </span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
