'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowRight, Download, Mail, Sparkles } from 'lucide-react';
import { siteConfig } from '@/config/site';

const techStack = ['React', 'Next.js', 'JavaScript', 'Node.js', 'PostgreSQL', 'Postman', 'Github'];

export function Hero() {
  return (
    <section
      className="relative min-h-[calc(100dvh-var(--nav-height))] flex items-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Grid background */}
      <div className="absolute inset-0 hero-grid opacity-40 pointer-events-none" aria-hidden />

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'var(--gradient-hero)' }}
        aria-hidden
      />

      {/* Soft glow orb */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full pointer-events-none blur-3xl"
        style={{ background: 'var(--accent-glow)', opacity: 0.25 }}
        aria-hidden
      />

      <div className="container relative z-10 py-20 md:py-28">
        <div className="max-w-4xl">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-6"
              style={{
                background: 'var(--accent-dim)',
                color: 'var(--accent)',
                border: '1px solid var(--border-accent)',
              }}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ background: 'var(--accent)' }}
                />
                <span
                  className="relative inline-flex rounded-full h-2 w-2"
                  style={{ background: 'var(--accent)' }}
                />
              </span>
              Open to hybrid opportunities
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="font-bold tracking-tight mb-6 text-balance"
            style={{ color: 'var(--text-primary)' }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
          >
            Software Engineer building{' '}
            <span className="gradient-text">modern web</span>{' '}
            experiences.
          </motion.h1>
          Software Engineer building , data-driven web applications.

          {/* Supporting text */}
          <motion.p
            className="text-lg md:text-xl leading-relaxed mb-8 max-w-2xl"
            style={{ color: 'var(--text-secondary)' }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
          >
            React.js / Frontend Engineer with 2+ years of experience building dashboards, data-driven applications, and REST APIs. Skilled in React.js, JavaScript, Material UI, Redux Toolkit, and Node.js.
          </motion.p>

          {/* Tech stack line */}
          <motion.div
            className="flex flex-wrap gap-2 mb-10"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {techStack.map((tech, i) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md text-xs font-medium"
                style={{
                  background: 'var(--bg-tertiary)',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border)',
                }}
              >
                {tech}
              </span>
            ))}
            <span
              className="px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1"
              style={{
                background: 'var(--accent-dim)',
                color: 'var(--accent)',
                border: '1px solid var(--border-accent)',
              }}
            >
              <Sparkles size={11} />
              + more
            </span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap gap-3 mb-10"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Link
              href="/projects"
              id="hero-view-projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{ background: 'var(--accent)', color: '#fff', marginTop: '0.8rem' }}
            >
              View Projects
              <ArrowRight size={15} />
            </Link>
            <a
              href={siteConfig.resumeUrl}
              id="hero-download-resume"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 hover:border-[var(--border-accent)] hover:bg-[var(--accent-dim)]"
              style={{
                border: '1px solid var(--border)',
                color: 'var(--text-primary)',
                marginTop: '0.8rem'
              }}
            >
              <Download size={15} />
              Resume
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.65 }}
          >
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              id="hero-github"
              className="flex items-center gap-1.5 text-sm transition-colors duration-200 hover:text-[var(--text-primary)]"
              style={{ color: 'var(--text-secondary)', marginTop: "0.8rem" }}

            >
              GitHub
            </a>
            <span style={{ color: 'var(--border)' }}>·</span>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              id="hero-linkedin"
              className="flex items-center gap-1.5 text-sm transition-colors duration-200 hover:text-[var(--text-primary)]"
              style={{ color: 'var(--text-secondary)', marginTop: "0.8rem" }}
            >

              LinkedIn
            </a>
            <span style={{ color: 'var(--border)' }}>·</span>
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Email"
              id="hero-email"
              className="flex items-center gap-1.5 text-sm transition-colors duration-200 hover:text-[var(--text-primary)]"
              style={{ color: 'var(--text-secondary)', marginTop: "0.8rem" }}
            >
              <Mail size={16} />
              Email
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, var(--bg-primary), transparent)',
        }}
        aria-hidden
      />
    </section>
  );
}
