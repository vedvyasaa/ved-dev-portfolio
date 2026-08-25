import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/Components/ui/SectionHeader';
import { ExperienceTimeline } from './ExperienceTimeline';
import { FadeIn } from '@/Components/animations/FadeIn';
import { experiences } from '@/data/experience';

export function ExperiencePreview() {
  const preview = experiences.slice(0, 2);

  return (
    <section className="section" aria-labelledby="experience-preview-heading">
      <div className="container">
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <SectionHeader
              eyebrow="Experience"
              title="Where I've worked"
              description="Building production-grade software across roles and companies."
            />
            <Link
              href="/experience"
              id="view-all-experience"
              className="inline-flex items-center gap-1.5 text-sm font-medium flex-shrink-0 transition-colors hover:text-[var(--text-primary)]"
              style={{ color: 'var(--accent)' }}
            >
              Full timeline
              <ArrowRight size={15} />
            </Link>
          </div>
        </FadeIn>

        <ExperienceTimeline experiences={preview} compact />
      </div>
    </section>
  );
}
