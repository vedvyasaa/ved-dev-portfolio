import type { Metadata } from 'next';
import { Mail, MapPin, Clock } from 'lucide-react';
import { ContactForm } from '@/Components/contact/ContactForm';
import { FadeIn } from '@/Components/animations/FadeIn';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Get in touch with ${siteConfig.name} — available for remote software engineering roles and freelance projects.`,
};

export default function ContactPage() {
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
              Contact
            </span>
            <h1
              className="font-bold mb-6 max-w-2xl text-balance"
              style={{ color: 'var(--text-primary)' }}
            >
              Let's build something useful.
            </h1>
            <p
              className="text-lg leading-relaxed max-w-xl"
              style={{ color: 'var(--text-secondary)' }}
            >
              Whether you have a role, a project, or just want to connect — I'd love to hear from you.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Content */}
      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-[1fr_400px] gap-12 max-w-5xl">
            {/* Form */}
            <FadeIn direction="left">
              <h2
                className="font-semibold mb-6"
                style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}
              >
                Send me a message
              </h2>
              <ContactForm />
            </FadeIn>

            {/* Sidebar */}
            <FadeIn direction="right" delay={0.15}>
              <div className="flex flex-col gap-6">
                {/* Contact info card */}
                <div
                  className="card p-6"
                  style={{ background: 'var(--bg-card)' }}
                >
                  <h3
                    className="font-semibold text-sm mb-5"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Other ways to reach me
                  </h3>
                  <div className="flex flex-col gap-4">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      id="contact-page-email"
                      className="flex items-center gap-3 text-sm transition-colors hover:text-[var(--accent)]"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: 'var(--accent-dim)' }}
                      >
                        <Mail size={16} style={{ color: 'var(--accent)' }} />
                      </div>
                      {siteConfig.email}
                    </a>

                    <a
                      href={siteConfig.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      id="contact-page-linkedin"
                      className="flex items-center gap-3 text-sm transition-colors hover:text-[var(--accent)]"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: 'var(--accent-dim)' }}
                      >

                      </div>
                      LinkedIn
                    </a>

                    <a
                      href={siteConfig.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      id="contact-page-github"
                      className="flex items-center gap-3 text-sm transition-colors hover:text-[var(--accent)]"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: 'var(--accent-dim)' }}
                      >

                      </div>
                      GitHub
                    </a>
                  </div>
                </div>

                {/* Info card */}
                <div
                  className="card p-6"
                  style={{ background: 'var(--bg-card)' }}
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      <MapPin size={15} style={{ color: 'var(--accent)' }} />
                      {siteConfig.location}
                    </div>
                    <div className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      <Clock size={15} style={{ color: 'var(--accent)' }} />
                      IST (UTC+5:30) — Open to remote worldwide
                    </div>
                  </div>
                  <div
                    className="mt-4 pt-4 text-xs"
                    style={{
                      borderTop: '1px solid var(--border)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    I typically respond within 24–48 hours.
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
