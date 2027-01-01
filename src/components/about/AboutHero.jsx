import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import { CountUp } from '../motion/CountUp'
import { RevealText } from '../motion/RevealText'
import { Container } from '../ui/Container'

export function AboutHero() {
  return (
    <section className="bg-surface pb-12 pt-8 sm:pt-12 lg:pb-16 lg:pt-16">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-ink-subtle">
          <Link to="/" className="hover:text-ink">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span className="font-medium text-ink">About &amp; Hoodi Office</span>
        </nav>

        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <RevealText delay={0}>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-emerald">
                Since {siteConfig.establishedYear}
              </p>
            </RevealText>
            <RevealText delay={80}>
              <h1 className="font-serif text-[clamp(2.25rem,4.4vw,3.5rem)] font-normal leading-[1.1] tracking-tight text-ink">
                {siteConfig.companyName}
              </h1>
            </RevealText>
            <RevealText delay={160}>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                {siteConfig.tagline}. Based at Hoodi Circle on Whitefield Road, we partner with
                businesses, operators, and landowners across East Bangalore.
              </p>
            </RevealText>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-3xl border border-line bg-surface-alt p-6 sm:p-8">
              <p className="font-serif text-4xl font-normal text-ink sm:text-5xl">
                <CountUp target={siteConfig.yearsExperience} suffix="+" />
              </p>
              <p className="mt-2 text-sm font-medium text-ink">Years in Hoodi &amp; East Bangalore</p>
              <p className="mt-1 text-xs text-ink-subtle">
                Serving commercial tenants, build-to-suit operators, and land buyers since{' '}
                {siteConfig.establishedYear}.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
