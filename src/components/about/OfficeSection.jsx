import { useState } from 'react'
import { Clock, Expand, Mail, MapPin, Phone } from 'lucide-react'
import { images } from '../../data/images'
import { siteConfig } from '../../data/siteConfig'
import { FadeIn } from '../motion/FadeIn'
import { Lightbox } from '../property/Lightbox'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function OfficeSection() {
  const [lightboxIndex, setLightboxIndex] = useState(null)

  return (
    <section id="office" className="section-pad overflow-hidden bg-surface-alt">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Hoodi Office"
            title="Visit us on Whitefield Road"
            description="Drop by our Hoodi Circle office during working hours to discuss commercial rentals, build-to-suit projects, or land parcels."
            className="md:max-w-xl"
          />
          <a
            href={siteConfig.phones.primaryHref}
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-line bg-surface px-5 py-3 text-sm font-semibold text-navy shadow-sm transition-colors hover:border-navy hover:bg-navy hover:text-surface"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy text-surface transition-colors group-hover:bg-surface group-hover:text-navy">
              <Phone className="h-4 w-4" strokeWidth={1.8} />
            </span>
            Call the office
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:mt-12 lg:grid-cols-[minmax(0,1.55fr)_minmax(330px,0.75fr)]">
          <div className="grid min-h-[560px] grid-cols-1 grid-rows-[1fr_1fr_1fr] gap-3 sm:grid-cols-2 sm:grid-rows-[1fr_1fr] lg:min-h-[520px]">
            {images.office.map((photo, index) => {
              const placement =
                index === 0
                  ? 'sm:row-span-2'
                  : index === 1
                    ? 'sm:col-start-2 sm:row-start-1'
                    : 'sm:col-start-2 sm:row-start-2'

              return (
                <FadeIn
                  key={photo.src}
                  delay={index * 60}
                  className={placement}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`Open office photo ${index + 1} in lightbox`}
                    className="group relative h-full min-h-[220px] w-full overflow-hidden rounded-[22px] border border-white/70 bg-surface text-left shadow-[0_16px_40px_rgba(11,37,69,0.08)]"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="hover-zoom-img h-full w-full object-cover"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-navy/25 via-transparent to-transparent opacity-60" />
                    <span className="absolute bottom-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/95 text-navy shadow-md transition-transform duration-300 group-hover:scale-105">
                      <Expand className="h-4 w-4" strokeWidth={1.8} />
                    </span>
                  </button>
                </FadeIn>
              )
            })}
          </div>

          <FadeIn delay={120}>
            <div className="relative flex h-full min-h-[520px] flex-col overflow-hidden rounded-[28px] bg-navy p-7 text-surface shadow-[0_24px_60px_rgba(11,37,69,0.14)] sm:p-9">
              <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full border border-surface/10" />
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full border border-surface/10" />

              <div>
                <img
                  src="/ns-horizontal-dark-bg.png"
                  alt={siteConfig.companyName}
                  className="mb-5 h-11 w-auto max-w-[260px] object-contain sm:h-12"
                />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-soft/80">
                  Office Details
                </p>
                <h3 className="mt-3 font-serif text-[2rem] font-normal leading-tight text-surface">
                  {siteConfig.companyName}
                </h3>

                <ul className="mt-8 divide-y divide-surface/10 text-sm text-surface/90">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-emerald-soft" strokeWidth={1.7} />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-surface/55">
                        Address
                      </p>
                      <p className="mt-2 leading-relaxed">{siteConfig.address}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3 pt-5">
                    <Phone className="mt-1 h-4 w-4 shrink-0 text-emerald-soft" strokeWidth={1.7} />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-surface/55">
                        Phone
                      </p>
                      <p className="mt-2">
                        <a href={siteConfig.phones.primaryHref} className="hover:underline">
                          {siteConfig.phones.primary}
                        </a>
                        {' / '}
                        <a href={siteConfig.phones.secondaryHref} className="hover:underline">
                          {siteConfig.phones.secondary}
                        </a>
                      </p>
                    </div>
                  </li>

                  {siteConfig.email && (
                    <li className="flex items-start gap-3 pt-5">
                      <Mail
                        className="mt-1 h-4 w-4 shrink-0 text-emerald-soft"
                        strokeWidth={1.7}
                      />
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-surface/55">
                          Email
                        </p>
                        <a href={`mailto:${siteConfig.email}`} className="mt-2 block hover:underline">
                          {siteConfig.email}
                        </a>
                      </div>
                    </li>
                  )}

                  <li className="flex items-start gap-3 pt-5">
                    <Clock className="mt-1 h-4 w-4 shrink-0 text-emerald-soft" strokeWidth={1.7} />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-surface/55">
                        Hours
                      </p>
                      <p className="mt-2">{siteConfig.hours}</p>
                    </div>
                  </li>
                </ul>
              </div>

              {siteConfig.reraNumber && (
                <p className="mt-6 border-t border-surface/15 pt-4 text-xs text-surface/75">
                  RERA: {siteConfig.reraNumber}
                </p>
              )}
            </div>
          </FadeIn>
        </div>
      </Container>

      <Lightbox
        images={images.office}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  )
}
