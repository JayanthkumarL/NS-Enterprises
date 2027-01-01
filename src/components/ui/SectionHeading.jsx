import { FadeIn } from '../motion/FadeIn'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
  headingAs: Heading = 'h2',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'

  return (
    <FadeIn className={`${alignment} ${className}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-emerald">
          {eyebrow}
        </p>
      )}
      <Heading className="font-serif text-[clamp(1.875rem,3.4vw,2.75rem)] font-normal leading-[1.15] tracking-tight text-ink">
        {title}
      </Heading>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-[17px]">
          {description}
        </p>
      )}
    </FadeIn>
  )
}
