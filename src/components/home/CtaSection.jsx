import { MessageCircle, Phone } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import { getWhatsAppUrl } from '../../utils/contact'
import { FadeIn } from '../motion/FadeIn'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

export function CtaSection({ onOpenEnquiry }) {
  const whatsappUrl = getWhatsAppUrl(
    'Hello N.S. Enterprises, I would like to schedule a site visit or discuss a property requirement.'
  )

  return (
    <section className="bg-surface pb-16 lg:pb-24">
      <Container>
        <FadeIn>
          <div className="rounded-3xl bg-navy px-6 py-12 text-surface sm:px-10 sm:py-16 lg:px-14">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <img
                  src="/ns-horizontal-dark-bg.png"
                  alt={siteConfig.companyName}
                  className="mb-5 h-11 w-auto max-w-[260px] object-contain sm:h-12"
                />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-soft">
                  Schedule a Walkthrough
                </p>
                <h2 className="mt-3 font-serif text-[clamp(1.75rem,3.2vw,2.5rem)] font-normal leading-tight text-surface">
                  Looking for commercial space, a build-to-suit site, or land in East Bangalore?
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-surface/80 sm:text-base">
                  Speak directly with our Hoodi office on {siteConfig.phones.primary} or send your
                  requirements on WhatsApp.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                <Button href={siteConfig.phones.primaryHref} variant="inverse">
                  <Phone className="h-4 w-4" strokeWidth={1.5} />
                  Call Now
                </Button>
                <Button
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="emerald"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  WhatsApp
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => onOpenEnquiry('')}
                  className="border-surface/25 bg-transparent text-surface hover:bg-navy-hover"
                >
                  Enquiry Form
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  )
}
