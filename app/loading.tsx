export default function Loading() {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-[50vh] gap-4"
      aria-label="Loading"
      role="status"
    >
      <div
        className="w-8 h-8 rounded-full border-2 animate-spin"
        style={{
          borderColor: 'var(--border)',
          borderTopColor: 'var(--accent)',
        }}
        aria-hidden
      />
      <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
        Loading...
      </p>
    </div>
  );
}
