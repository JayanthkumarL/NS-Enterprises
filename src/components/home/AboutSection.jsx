import { ArrowUpRight, MapPin } from 'lucide-react'
import { images } from '../../data/images'
import { siteConfig } from '../../data/siteConfig'
import { FadeIn } from '../motion/FadeIn'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function AboutSection() {
  return (
    <section id="about" className="section-pad bg-surface">
      <Container>
        <SectionHeading
          eyebrow="About N.S. Enterprises"
          title="Rooted in Hoodi since 1996"
          description="30+ years of direct land promotion, commercial leasing, and build-to-suit development in East Bangalore."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-4">
            <div className="h-full overflow-hidden rounded-3xl border border-line bg-surface-alt">
              <div className="aspect-[4/5] h-full w-full overflow-hidden">
                <img
                  src={images.founder.src}
                  alt={images.founder.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={80} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-line bg-surface-alt p-6 sm:p-8">
              <div>
                <blockquote className="font-serif text-2xl font-normal italic leading-relaxed text-ink">
                  &ldquo;{siteConfig.founderQuote}&rdquo;
                </blockquote>
                <div className="mt-5 border-t border-line pt-4">
                  <p className="text-base font-medium text-ink">{siteConfig.founderName}</p>
                  <p className="text-xs text-ink-subtle">{siteConfig.founderRole}</p>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  Direct site walkthroughs and transparent leasing across Bangalore.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/about" variant="primary">
                  About the Company
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </Button>
                <Button to="/about#office" variant="secondary">
                  Visit Hoodi Office
                </Button>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={160} className="md:col-span-2 lg:col-span-3">
            <div className="flex h-full flex-col gap-6">
              <div className="overflow-hidden rounded-3xl border border-line bg-surface-alt">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={images.office[0].src}
                    alt={images.office[0].alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between rounded-3xl bg-navy p-6 text-surface">
                <div>
                  <img
                    src="/ns-horizontal-dark-bg.png"
                    alt={siteConfig.companyName}
                    className="mb-4 h-10 w-auto max-w-[220px] object-contain"
                  />
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-soft">
                    <MapPin className="h-4 w-4" strokeWidth={1.5} />
                    <span>Hoodi Office</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-surface/90">
                    {siteConfig.address}
                  </p>
                </div>
                <p className="mt-4 border-t border-surface/15 pt-4 text-xs text-surface/80">
                  {siteConfig.hours}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}
