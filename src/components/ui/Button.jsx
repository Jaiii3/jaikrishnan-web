import { motion } from 'framer-motion'

const variants = {
  primary: 'bg-text-primary text-ink hover:bg-paper',
  secondary: 'border border-border-strong text-text-primary hover:border-text-primary',
  ink: 'bg-ink text-text-primary hover:bg-canvas',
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
  const classes = `group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`

  const motionProps = {
    whileHover: disabled ? undefined : { y: -1 },
    whileTap: disabled ? undefined : { y: 0, scale: 0.98 },
    transition: { duration: 0.15 },
  }

  if (as === 'button') {
    return (
      <motion.button type={type || 'button'} onClick={onClick} disabled={disabled} className={classes} {...motionProps}>
        {children}
      </motion.button>
    )
  }

  return (
    <motion.a href={href} onClick={onClick} download={download} target={target} rel={rel} className={classes} {...motionProps}>
      {children}
    </motion.a>
  )
}
