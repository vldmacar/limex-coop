export function LogoMark({ size = 26, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="7" cy="4.5" r="2.4" fill="rgb(var(--accent))" />
      <path d="M6 7 L8 7 L8.9 29 L5.1 29 Z" fill="currentColor" />
      <path
        d="M9 8 C15 6.2, 21 11.4, 28 9 L28 18 C21 20.4, 15 15.2, 9 17 Z"
        fill="rgb(var(--brand))"
      />
    </svg>
  );
}

export function Wordmark({ className = "" }) {
  return (
    <span className={`inline-flex items-baseline gap-[0.3em] ${className}`}>
      <span className="display text-[1.02rem] tracking-tight">LIMEX</span>
      <span className="text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-muted">
        Coop
      </span>
    </span>
  );
}
