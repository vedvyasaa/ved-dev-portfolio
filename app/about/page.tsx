import type { Metadata } from 'next';
import {
  Download,
  MapPin,
  Calendar,
  Code2,
  Lightbulb,
  BookOpen,
} from 'lucide-react';

import { SectionHeader } from '@/Components/ui/SectionHeader';
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from '@/Components/animations/FadeIn';

import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'About',
  description: `Learn about ${siteConfig.name} — a software engineer with 2+ years of experience in React, Next.js, Node.js, and growing expertise in AI engineering.`,
};

const philosophy = [
  {
    icon: Code2,
    title: 'Code is communication',
    body: 'I write code for the next developer who reads it, not just for the machine that runs it. Clear naming, small functions, and good abstractions are non-negotiable.',
  },
  {
    icon: Lightbulb,
    title: 'Ship, then iterate',
    body: 'A working product in the hands of users beats a perfect product in development. I favor incremental delivery, fast feedback loops, and continuous improvement.',
  },
  {
    icon: BookOpen,
    title: 'Always learning',
    body: "Technology moves fast. I invest time every week in learning — whether it's reading papers on LLMs, exploring new language features, or dissecting how great products are built.",
  },
];

const currentlyLearning = [
  'Python & FastAPI for AI microservices',
  'Retrieval-Augmented Generation (RAG) architectures',
  'LangChain for LLM orchestration',
  'Vector databases (ChromaDB, Weaviate)',
  'Prompt engineering and fine-tuning fundamentals',
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden py-20 md:py-28"
        style={{ background: 'var(--gradient-subtle)' }}
      >
        <div
          className="hero-grid pointer-events-none absolute inset-0 opacity-20"
          aria-hidden="true"
        />

        <div className="container relative z-10">
          <FadeIn>
            <span
              className="mb-6 inline-block text-xs font-semibold uppercase tracking-widest"
              style={{ color: 'var(--accent)' }}
            >
              About
            </span>

            <h1
              className="mb-6 max-w-3xl font-bold text-balance"
              style={{ color: 'var(--text-primary)' }}
            >
              Engineer by trade,{' '}
              <span className="gradient-text">builder by nature.</span>
            </h1>

            <p
              className="max-w-2xl text-lg leading-relaxed md:text-xl"
              style={{ color: 'var(--text-secondary)' }}
            >
              I&apos;m {siteConfig.name} — a software engineer based in{' '}
              {siteConfig.location}. I specialize in building clean,
              performant web applications using React and Node.js, and I&apos;m
              actively transitioning into AI engineering.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <div
                className="flex items-center gap-2 text-sm"
                style={{ color: 'var(--text-muted)' }}
              >
                <MapPin size={15} />
                {siteConfig.location}
              </div>

              <div
                className="flex items-center gap-2 text-sm"
                style={{ color: 'var(--text-muted)' }}
              >
                <Calendar size={15} />
                2+ years experience
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Career Journey */}
      <section className="section">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <FadeIn direction="left">
              <SectionHeader
                eyebrow="Journey"
                title="How I got here"
              />

              <div
                className="mt-6 flex flex-col gap-4 text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                <p>
                  My path into software engineering started with a fascination
                  for how things work on the web. Early on, I taught myself
                  HTML, CSS, and JavaScript — then quickly discovered the power
                  of React for building interactive interfaces.
                </p>

                <p>
                  Over time, that curiosity expanded to the server side. I
                  learned Node.js, NestJS, and PostgreSQL, eventually building
                  full-stack applications that handle real user data at scale.
                </p>

                <p>
                  Today I&apos;m channeling that same curiosity into AI. The
                  intersection of software engineering and machine learning is
                  the most exciting space I&apos;ve seen, and I&apos;m committed
                  to building deep expertise here.
                </p>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.1}>
              <SectionHeader
                eyebrow="Currently Learning"
                title="AI Engineering focus"
              />

              <ul className="mt-6 flex flex-col gap-3">
                {currentlyLearning.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <span
                      className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded text-xs"
                      style={{
                        background: 'var(--accent-dim)',
                        color: 'var(--accent)',
                      }}
                    >
                      →
                    </span>

                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section
        className="section"
        style={{ background: 'var(--bg-secondary)' }}
        aria-labelledby="philosophy-heading"
      >
        <div className="container">
          <FadeIn className="mb-12">
            <SectionHeader
              eyebrow="Philosophy"
              title="How I think about engineering"
              description="Principles that guide how I approach building software."
            />
          </FadeIn>

          <StaggerContainer
            className="grid gap-5 md:grid-cols-3"
            staggerDelay={0.1}
          >
            {philosophy.map(({ icon: Icon, title, body }) => (
              <StaggerItem key={title}>
                <div
                  className="card flex h-full flex-col gap-5 p-6 sm:p-7"
                  style={{ background: 'var(--bg-card)' }}
                >
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-lg"
                    style={{ background: 'var(--accent-dim)' }}
                  >
                    <Icon
                      size={20}
                      style={{ color: 'var(--accent)' }}
                    />
                  </div>

                  <h3
                    className="font-semibold"
                    style={{
                      color: 'var(--text-primary)',
                      fontSize: '1rem',
                    }}
                  >
                    {title}
                  </h3>

                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Resume CTA */}
      <section className="section">
        <div className="container">
          <FadeIn>
            <div
              className="card flex flex-col items-center justify-between gap-6 p-8 sm:flex-row"
              style={{ background: 'var(--bg-card)' }}
            >
              <div>
                <h2
                  className="mb-2 font-bold"
                  style={{
                    color: 'var(--text-primary)',
                    fontSize: '1.25rem',
                  }}
                >
                  Want the full picture?
                </h2>

                <p
                  className="text-sm"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Download my resume for a complete overview of my experience
                  and skills.
                </p>
              </div>

              <a
                href={siteConfig.resumeUrl}
                id="about-download-resume"
                download
                className="inline-flex flex-shrink-0 items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-200 hover:opacity-90 active:scale-95"
                style={{
                  background: 'var(--accent)',
                  color: '#fff',
                }}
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