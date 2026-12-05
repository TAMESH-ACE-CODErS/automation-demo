export function TargetMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="40" r="13" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.25" />
      <circle cx="24" cy="40" r="7.5" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.25" />
      <circle cx="24" cy="40" r="2.5" fill="currentColor" />
      <path d="M24 40L48 16" stroke="currentColor" strokeWidth="1.5" />
      <path d="M48 16H38M48 16V26" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}
