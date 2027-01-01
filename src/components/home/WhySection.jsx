import { Building, Compass, Handshake, ShieldCheck } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import { Stagger, StaggerItem } from '../motion/Stagger'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

const ICONS = [Compass, Handshake, Building, ShieldCheck]

export function WhySection() {
  return (
    <section className="section-pad border-y border-line bg-surface-alt">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Why N.S. Enterprises"
              title="Direct accountability on every site"
              description="Practical real estate guidance grounded in 30+ years of local presence in Hoodi and East Bangalore."
            />
          </div>

          <div className="lg:col-span-8">
            <Stagger className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {siteConfig.whyUs.map((item, idx) => {
                const Icon = ICONS[idx % ICONS.length]
                return (
                  <StaggerItem key={item.title}>
                    <div className="h-full rounded-3xl border border-line bg-surface p-6 sm:p-7">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-soft text-emerald">
                        <Icon className="h-5 w-5" strokeWidth={1.5} />
                      </span>
                      <h3 className="mt-5 font-serif text-xl font-normal text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    </div>
                  </StaggerItem>
                )
              })}
            </Stagger>
          </div>
        </div>
      </Container>
    </section>
  )
}
