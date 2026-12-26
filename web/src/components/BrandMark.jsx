export function BrandMark({ className = 'w-7 h-7' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="18" fill="currentColor" fillOpacity="0.08" />
      <path
        d="M17 40C17 29.507 25.507 21 36 21H47"
        stroke="var(--accent)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M17 47L30 34C32.7 31.3 36.3 29.8 40.2 29.8H47"
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      <circle cx="47" cy="21" r="4.5" fill="currentColor" />
      <circle cx="17" cy="44" r="4.5" fill="var(--accent)" />
    </svg>
  );
}

