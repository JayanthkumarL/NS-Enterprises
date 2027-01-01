import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import { cn } from '../../utils/cn'
import { Button } from './Button'

const EASE = [0.22, 1, 0.36, 1]

const variantStyles = {
  standard: {
    section: 'py-10 sm:py-16 lg:py-20',
    title: 'text-[2.35rem] sm:text-6xl md:text-[4.25rem] leading-[1.06]',
    description: 'max-w-2xl text-base sm:text-lg',
    header: 'gap-5 sm:gap-6',
    content: 'gap-8 sm:gap-12',
    media: 'max-w-6xl',
    imageAspect: 'aspect-[4/3] sm:aspect-[16/9] max-h-[62vh]',
    bottomTitle: 'text-2xl sm:text-4xl md:text-5xl leading-[1.12]',
    overlap: 'mt-2 sm:mt-4',
  },
  compact: {
    section: 'py-14 sm:py-20',
    title: 'text-2xl sm:text-3xl md:text-4xl leading-[1.12]',
    description: 'max-w-sm text-sm',
    header: 'gap-4',
    content: 'gap-8 sm:gap-10',
    media: 'max-w-3xl',
    imageAspect: 'aspect-[16/11]',
    bottomTitle: 'text-xl sm:text-2xl md:text-3xl leading-[1.15]',
    overlap: 'mt-4',
  },
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
}

const mediaVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
}

function Reveal({ active, variants, className = '', children }) {
  if (!active) return <div className={className}>{children}</div>

  return (
    <motion.div variants={variants || itemVariants} className={className}>
      {children}
    </motion.div>
  )
}

export function Hero09({
  eyebrow,
  title,
  titleLine2,
  description,
  ctaLabel,
  onCtaClick,
  heroImage,
  heroAlt = '',
  bottomTitle,
  bottomTitleLine2,
  bottomText,
  animation = 'subtle',
  variant = 'standard',
}) {
  const reduced = useReducedMotion()
  const animate = animation === 'subtle' && !reduced
  const vs = variantStyles[variant] || variantStyles.standard

  return (
    <section className="relative isolate flex min-h-[calc(100svh-5rem)] w-full flex-col justify-center overflow-hidden bg-surface">
      <motion.div
        className={cn(
          'relative z-10 mx-auto flex w-full max-w-site flex-col px-6',
          vs.section,
          vs.content
        )}
        variants={animate ? containerVariants : undefined}
        initial={animate ? 'hidden' : false}
        animate={animate ? 'visible' : undefined}
      >
        <Reveal
          active={animate}
          className={cn(
            'mx-auto flex w-full max-w-4xl flex-col items-center text-center',
            vs.header
          )}
        >
          {eyebrow && (
            <div className="flex items-center justify-center gap-3">
              <span className="hidden h-px w-8 bg-emerald/40 sm:block" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
                {eyebrow}
              </p>
              <span className="hidden h-px w-8 bg-emerald/40 sm:block" aria-hidden="true" />
            </div>
          )}

          {title && (
            <h1 className={cn('font-serif font-normal tracking-tight text-ink text-balance', vs.title)}>
              {title}
              {titleLine2 && (
                <>
                  <br />
                  <span className="italic text-emerald">{titleLine2}</span>
                </>
              )}
            </h1>
          )}

          {description && (
            <p className={cn('text-ink-muted leading-relaxed text-balance', vs.description)}>
              {description}
            </p>
          )}

          {ctaLabel && onCtaClick && (
            <div className="pt-1">
              <Button variant="primary" onClick={onCtaClick}>
                <span>{ctaLabel}</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.5} />
              </Button>
            </div>
          )}

        </Reveal>

        {heroImage && (
          <Reveal active={animate} variants={mediaVariants} className="w-full">
            <div className={cn('relative mx-auto w-full', vs.media)}>
              <div className="relative mx-auto w-full overflow-hidden">
                <img
                  src={heroImage}
                  alt={heroAlt}
                  loading="eager"
                  decoding="async"
                  className={cn('w-full object-cover object-center', vs.imageAspect)}
                />
                {/* Soft 4-edge white fade matching Hero09 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-px"
                  style={{
                    background: [
                      'linear-gradient(to bottom, #FFFFFF 0%, rgba(255,255,255,0) 32%)',
                      'linear-gradient(to top, #FFFFFF 0%, rgba(255,255,255,0) 26%)',
                      'linear-gradient(to right, #FFFFFF 0%, rgba(255,255,255,0) 24%)',
                      'linear-gradient(to left, #FFFFFF 0%, rgba(255,255,255,0) 24%)',
                    ].join(', '),
                  }}
                />
              </div>
            </div>
          </Reveal>
        )}

        {(bottomTitle || bottomText) && (
          <Reveal active={animate} className="w-full">
            <div className={cn('grid grid-cols-1 items-end gap-6 lg:grid-cols-2', vs.overlap)}>
              {bottomTitle && (
                <h2
                  className={cn(
                    'font-serif font-normal tracking-tight text-ink text-balance',
                    vs.bottomTitle
                  )}
                >
                  {bottomTitle}
                  {bottomTitleLine2 && (
                    <>
                      <br />
                      {bottomTitleLine2}
                    </>
                  )}
                </h2>
              )}
              {bottomText && (
                <p className="max-w-xs text-sm leading-relaxed text-ink-muted lg:justify-self-end">
                  {bottomText}
                </p>
              )}
            </div>
          </Reveal>
        )}
      </motion.div>
    </section>
  )
}
