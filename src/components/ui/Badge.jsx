export default function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-border bg-base/60 px-3 py-1 font-mono text-xs text-text-muted ${className}`}
    >
      {children}
    </span>
  )
}
