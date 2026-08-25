import { Mail, } from 'lucide-react';
import { FadeIn } from '@/Components/animations/FadeIn';
import { siteConfig } from '@/config/site';

export function ContactCTA() {
  return (
    <section
      className="section relative overflow-hidden"
      style={{ background: 'var(--bg-secondary)' }}
      aria-labelledby="contact-cta-heading"
    >
      {/* Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 pointer-events-none blur-3xl"
        style={{ background: 'var(--accent-glow)', opacity: 0.3 }}
        aria-hidden
      />

      <div className="container relative z-10">
        <FadeIn>
          <div className="max-w-2xl mx-auto text-center">
            <span
              className="inline-block text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: 'var(--accent)' }}
            >
              Get In Touch
            </span>

            <h2
              className="font-bold mb-4 text-balance"
              style={{ color: 'var(--text-primary)' }}
              id="contact-cta-heading"
            >
              Let's build something useful.
            </h2>

            <p className="text-lg leading-relaxed mb-10" style={{ color: 'var(--text-secondary)' }}>
              Whether you have a role that fits my skills, a project in mind, or just want
              to connect — I'm always open to a conversation.
            </p>

            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href={`mailto:${siteConfig.email}`}
                id="cta-email"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg text-sm font-semibold transition-all duration-200 hover:opacity-90 active:scale-95"
                style={{ background: 'var(--accent)', color: '#fff' }}
              >
                <Mail size={16} />
                Email Me
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                id="cta-linkedin"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg text-sm font-semibold transition-all duration-200 hover:border-[var(--border-accent)] hover:bg-[var(--accent-dim)]"
                style={{
                  border: '1px solid var(--border)',
                  color: 'var(--text-primary)',
                }}
              >

                LinkedIn
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
