import { Link } from 'react-router-dom'

const VARIANTS = {
  primary: 'bg-navy text-surface hover:bg-navy-hover border border-transparent',
  secondary: 'bg-surface text-ink border border-line hover:bg-surface-alt',
  emerald: 'bg-emerald text-surface hover:bg-emerald-hover border border-transparent',
  ghost: 'bg-transparent text-ink hover:bg-surface-alt border border-transparent',
  inverse: 'bg-surface text-navy hover:bg-navy-soft border border-transparent',
}

export function Button({
  children,
  variant = 'primary',
  to,
  href,
  type = 'button',
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 min-h-[48px] text-sm font-medium transition-colors duration-200 whitespace-nowrap'
  const classes = `${base} ${VARIANTS[variant] || VARIANTS.primary} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
