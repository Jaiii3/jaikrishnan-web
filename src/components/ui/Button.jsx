const variants = {
  primary: 'bg-accent-gradient text-base font-semibold hover:opacity-90',
  secondary: 'border border-border bg-surface/60 text-text-primary hover:border-accent-indigo/60',
  ghost: 'text-text-muted hover:text-text-primary',
}

export default function Button({
  as = 'a',
  href,
  onClick,
  type,
  download,
  target,
  rel,
  variant = 'primary',
  className = '',
  disabled = false,
  children,
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`

  if (as === 'button') {
    return (
      <button type={type || 'button'} onClick={onClick} disabled={disabled} className={classes}>
        {children}
      </button>
    )
  }

  return (
    <a href={href} onClick={onClick} download={download} target={target} rel={rel} className={classes}>
      {children}
    </a>
  )
}
