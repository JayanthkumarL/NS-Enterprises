import { images } from '../../data/images'
import { siteConfig } from '../../data/siteConfig'
import { FadeIn } from '../motion/FadeIn'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

export function FounderSection({ onOpenEnquiry }) {
  return (
    <section className="section-pad border-y border-line bg-surface-alt">
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <FadeIn className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-line bg-surface">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={images.founder.src}
                  alt={images.founder.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={80} className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald">
              Proprietor
            </p>
            <blockquote className="mt-4 font-serif text-[clamp(1.6rem,3vw,2.25rem)] font-normal italic leading-snug text-ink">
              &ldquo;{siteConfig.founderQuote}&rdquo;
            </blockquote>

            <div className="mt-5">
              <p className="text-base font-medium text-ink">{siteConfig.founderName}</p>
              <p className="text-sm text-ink-subtle">{siteConfig.founderRole}</p>
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted">
              Every property—from commercial godowns and retail units to build-to-suit sites and
              land parcels—is handled directly with clear terms and on-site walkthroughs.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="primary" onClick={() => onOpenEnquiry('')}>
                Schedule a Meeting
              </Button>
              <Button to="/#featured-properties" variant="secondary">
                View Active Properties
              </Button>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}
