import { FadeIn, StaggerContainer, StaggerItem } from '@/Components/animations/FadeIn';
import { SectionHeader } from '@/Components/ui/SectionHeader';

const stats = [
  { value: '2+', label: 'Years Experience', icon: '📅' },
  { value: '20+', label: 'Projects & Features', icon: '🚀' },
  { value: 'React', label: 'Primary Stack', icon: '⚛️' },
  { value: 'AI', label: 'Currently Exploring', icon: '🤖' },
];

export function AboutPreview() {
  return (
    <section className="section" aria-labelledby="about-preview-heading">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — text */}
          <div>
            <FadeIn direction="left">
              <SectionHeader
                eyebrow="About Me"
                title="Crafting products people love to use."
                description="I'm a software engineer from Chhattisgarh, India, focused on building clean, performant web applications. I care deeply about user experience, code quality, and shipping things that work."
              />
            </FadeIn>
            <FadeIn delay={0.2} direction="left">
              <p className="mt-4 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                My background spans React-heavy frontend work, full-stack Node.js development,
                and REST API design. I'm now building expertise in Python, FastAPI, and
                Generative AI — bridging traditional software engineering with modern AI tooling.
              </p>
            </FadeIn>
          </div>

          {/* Right — stat cards */}
          <StaggerContainer
            className="grid grid-cols-2 gap-4"
            staggerDelay={0.1}
          >
            {stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div
                  className="card p-6 flex flex-col gap-2"
                  style={{ background: 'var(--bg-card)' }}
                >
                  <span className="text-2xl" role="img" aria-hidden>
                    {stat.icon}
                  </span>
                  <span
                    className="text-2xl font-bold tracking-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    {stat.label}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
