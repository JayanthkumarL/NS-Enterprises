import { siteConfig } from '../../data/siteConfig'
import { Stagger, StaggerItem } from '../motion/Stagger'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function ProcessSection() {
  return (
    <section className="section-pad bg-surface">
      <Container>
        <SectionHeading
          eyebrow="How We Work"
          title="A clear four-step process"
          description="From your first call to site handover, every stage is handled directly with our Hoodi team."
        />

        <Stagger className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {siteConfig.processSteps.map((item) => (
            <StaggerItem key={item.step}>
              <div className="h-full rounded-3xl border border-line bg-surface-alt p-6 sm:p-7">
                <span className="font-serif text-3xl font-normal text-emerald">{item.step}</span>
                <h3 className="mt-4 font-serif text-2xl font-normal text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  )
}
