const TONES = {
  emerald: 'bg-emerald-soft text-emerald border-line',
  navy: 'bg-navy-soft text-navy border-line',
  neutral: 'bg-surface-alt text-ink-muted border-line',
}

export function Badge({ children, tone = 'emerald', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide ${TONES[tone] || TONES.emerald} ${className}`}
    >
      {children}
    </span>
  )
}
