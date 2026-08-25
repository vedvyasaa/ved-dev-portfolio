import { Mail } from 'lucide-react';

import { siteConfig } from '@/config/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="mt-auto border-t"
      style={{
        borderColor: 'var(--border)',
        background: 'var(--bg-secondary)',
      }}
      role="contentinfo"
    >
      <div className="container py-10">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Brand */}
          <div className="flex flex-col items-center gap-1 text-center md:items-start md:text-left">
            <span className="gradient-text text-lg font-bold">
              {siteConfig.name}
            </span>

            <span
              className="text-sm"
              style={{ color: 'var(--text-muted)' }}
            >
              {siteConfig.title}
            </span>
          </div>

          {/* Social Links */}
          <div
            className="flex items-center gap-2"
            aria-label="Social links"
          >
            {/* GitHub */}
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-9 w-9 items-center justify-center rounded-md text-[var(--text-secondary)] transition-all duration-200 hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"
            >
              <span
                className="text-xs font-semibold"
                aria-hidden="true"
              >
                GH
              </span>
            </a>

            {/* LinkedIn */}
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-9 w-9 items-center justify-center rounded-md text-[var(--text-secondary)] transition-all duration-200 hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"
            >
              <span
                className="text-xs font-semibold"
                aria-hidden="true"
              >
                in
              </span>
            </a>

            {/* Email */}
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Send email"
              className="flex h-9 w-9 items-center justify-center rounded-md text-[var(--text-secondary)] transition-all duration-200 hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"
            >
              <Mail size={18} />
            </a>
          </div>

          {/* Copyright */}
          <p
            className="text-sm"
            style={{ color: 'var(--text-muted)' }}
          >
            © {year} {siteConfig.shortName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}