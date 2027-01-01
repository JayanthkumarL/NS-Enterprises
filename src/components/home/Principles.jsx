import { ArrowDownRight } from 'lucide-react'
import { scrollToSection } from '../../hooks/useSmoothScroll'
import { FadeIn } from '../motion/FadeIn'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

export default function Principles() {
  return (
    <section
      aria-label="Our philosophy"
      className="bg-surface py-10 sm:py-14 lg:py-16"
    >
      <Container>
        <FadeIn>
          <div className="relative mx-auto max-w-4xl px-4 py-8 text-center sm:px-8 sm:py-12">
            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-emerald/40" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
                Our Philosophy
              </p>
              <span className="h-px w-10 bg-emerald/40" aria-hidden="true" />
            </div>

            <blockquote className="mx-auto max-w-3xl font-serif text-[clamp(1.65rem,3.4vw,2.75rem)] font-normal leading-[1.24] tracking-tight text-ink">
              &ldquo;For <span className="italic text-emerald">30+ years</span>, we&rsquo;ve
              believed a property deal should end with{' '}
              <span className="italic underline decoration-emerald/40 decoration-1 underline-offset-8">
                trust
              </span>
              , not just a signature.&rdquo;
            </blockquote>

            <div className="mx-auto mt-8 flex max-w-xs items-center justify-center gap-4">
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
              <img
                src="/ns-icon.png"
                alt="N.S. Enterprises emblem"
                className="h-7 w-7 object-contain opacity-90"
              />
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
            </div>

            <p className="mt-4 text-xs font-medium uppercase tracking-[0.16em] text-ink-subtle">
              N.S. Enterprises &bull; Hoodi, Bangalore
            </p>

            <div className="mt-8 flex justify-center">
              <Button
                variant="primary"
                onClick={() => scrollToSection('featured-properties')}
              >
                <span>View Selected Properties</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.5} />
              </Button>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  )
}
