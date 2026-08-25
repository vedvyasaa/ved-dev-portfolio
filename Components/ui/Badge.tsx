import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'muted' | 'success' | 'warning';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default: 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] border border-[var(--border)]',
    accent: 'bg-[var(--accent-dim)] text-[var(--accent)] border border-[var(--border-accent)]',
    muted: 'bg-[var(--bg-secondary)] text-[var(--text-muted)]',
    success: 'bg-[rgba(63,185,80,0.1)] text-[var(--success)] border border-[rgba(63,185,80,0.2)]',
    warning: 'bg-[rgba(210,153,34,0.1)] text-[var(--warning)] border border-[rgba(210,153,34,0.2)]',
  };

  return (
    <span className={cn('badge', variants[variant], className)}>
      {children}
    </span>
  );
}
