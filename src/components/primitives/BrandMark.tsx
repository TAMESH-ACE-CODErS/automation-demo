export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3.25" y="3.25" width="17.5" height="17.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="6" className="text-accent" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16.5 7.5L12 12" className="text-accent" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  )
}
