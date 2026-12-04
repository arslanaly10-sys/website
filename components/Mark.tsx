export default function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <rect x="10" y="22" width="14" height="68" rx="2" fill="currentColor" />
      <path d="M24 22 L38 22 L76 78 L76 90 L66 90 L24 30 Z" fill="currentColor" />
      <rect x="76" y="34" width="14" height="56" rx="2" fill="currentColor" />
      <path d="M62 10 L94 10 L94 42 L83 31 L76 38 L66 27 L73 20 Z" fill="currentColor" />
    </svg>
  );
}
