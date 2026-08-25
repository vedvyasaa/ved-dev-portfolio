import type { Metadata } from 'next';
import { SectionHeader } from '@/Components/ui/SectionHeader';
import { ExperienceTimeline } from '@/Components/experience/ExperienceTimeline';
import { FadeIn } from '@/Components/animations/FadeIn';
import { experiences } from '@/data/experience';
import { siteConfig } from '@/config/site';
import { Download } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Experience',
  description: `Professional experience of ${siteConfig.name} — software engineer specializing in React, Node.js, and full-stack development.`,
};

export default function ExperiencePage() {
  return (
    <>
      {/* Page header */}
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
              Experience
            </span>
            <h1
              className="font-bold mb-6 max-w-2xl text-balance"
              style={{ color: 'var(--text-primary)' }}
            >
              My professional timeline
            </h1>
            <p
              className="text-lg leading-relaxed max-w-xl"
              style={{ color: 'var(--text-secondary)' }}
            >
              2+ years building production software across full-stack and frontend roles.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Timeline */}
      <section className="section">
        <div className="container max-w-3xl">
          <FadeIn className="mb-10">
            <SectionHeader
              eyebrow={`${experiences.length} roles`}
              title="Work history"
            />
          </FadeIn>
          <ExperienceTimeline experiences={experiences} />
        </div>
      </section>

      {/* Resume CTA */}
      <section
        className="section"
        style={{ background: 'var(--bg-secondary)' }}
      >
        <div className="container">
          <FadeIn>
            <div
              className="card p-8 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-3xl mx-auto"
              style={{ background: 'var(--bg-card)' }}
            >
              <div>
                <h2
                  className="font-semibold mb-1"
                  style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}
                >
                  Get the full version
                </h2>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  My resume includes additional context, metrics, and project details.
                </p>
              </div>
              <a
                href={siteConfig.resumeUrl}
                id="experience-download-resume"
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold flex-shrink-0 transition-all hover:opacity-90 active:scale-95"
                style={{ background: 'var(--accent)', color: '#fff' }}
              >
                <Download size={16} />
                Download Resume
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
