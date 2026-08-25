import Link from 'next/link';

export default function NotFound() {
  return (
    <section
      className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4"
      aria-label="Page not found"
    >
      <p
        className="text-8xl font-bold mb-4 gradient-text"
        aria-hidden
      >
        404
      </p>
      <h1
        className="font-bold mb-4"
        style={{ color: 'var(--text-primary)', fontSize: '1.75rem' }}
      >
        Page not found
      </h1>
      <p className="text-base mb-8 max-w-sm" style={{ color: 'var(--text-secondary)' }}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        href="/"
        id="not-found-home"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 hover:opacity-90"
        style={{ background: 'var(--accent)', color: '#fff' }}
      >
        Back to home
      </Link>
    </section>
  );
}
