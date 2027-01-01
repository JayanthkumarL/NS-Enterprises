import { Link, useLocation, useParams } from 'react-router-dom'
import { Calendar, CheckCircle2, ChevronRight, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Gallery } from '../components/property/Gallery'
import { PropertyCard } from '../components/property/PropertyCard'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { FadeIn } from '../components/motion/FadeIn'
import { getPropertyBySlug, properties } from '../data/properties'
import { siteConfig } from '../data/siteConfig'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { getPropertyWhatsAppUrl } from '../utils/contact'
import NotFound from './NotFound'

export default function PropertyDetail({ onOpenEnquiry, onSelectCategory }) {
  const { slug } = useParams()
  const location = useLocation()
  const property = getPropertyBySlug(slug)

  useDocumentMeta({
    title: property
      ? `${property.title} | N.S. Enterprises`
      : 'Property Not Found | N.S. Enterprises',
    description: property
      ? property.summary
      : 'The requested property listing could not be found.',
  })

  if (!property) {
    return <NotFound />
  }

  const whatsappUrl = getPropertyWhatsAppUrl(property.title)
  const requestedCategory = location.state?.projectCategory
  const projectCategory = property.categories.includes(requestedCategory)
    ? requestedCategory
    : property.categories[0] || property.category
  const categoryProjects = properties.filter((item) =>
    item.categories.includes(projectCategory)
  )
  const currentProjectIndex = categoryProjects.findIndex((item) => item.slug === property.slug)
  const nextProject =
    categoryProjects.length > 1
      ? categoryProjects[(currentProjectIndex + 1) % categoryProjects.length]
      : null

  return (
    <article className="bg-surface pb-16 pt-8 sm:pt-12 lg:pb-24">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-ink-subtle">
          <Link to="/" className="hover:text-ink">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          <Link
            to="/#featured-properties"
            state={{ filter: projectCategory }}
            onClick={() => onSelectCategory?.(projectCategory)}
            className="hover:text-ink"
          >
            Projects
          </Link>
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span className="font-medium text-ink">{property.title}</span>
        </nav>

        <FadeIn>
        <header className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge tone="emerald">{property.category}</Badge>
            <span className="text-xs font-medium text-ink-subtle">{property.propertyType}</span>
            <span className="text-xs text-ink-subtle">&bull;</span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-subtle">
              <MapPin className="h-3.5 w-3.5 text-emerald" strokeWidth={1.5} />
              {property.location}, Bangalore
            </span>
          </div>

          <h1 className="mt-4 font-serif text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.12] tracking-tight text-ink">
            {property.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {property.summary}
          </p>
        </header>
        </FadeIn>

        <FadeIn delay={80} className="mt-8 lg:mt-10">
          <Gallery images={property.gallery} title={property.title} />
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <FadeIn>
            <section className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-normal text-ink">Specifications</h2>
              <div className="mt-5 overflow-hidden rounded-2xl border border-line">
                <table className="w-full border-collapse text-left text-sm">
                  <tbody>
                    {property.specs.map((spec, idx) => (
                      <tr
                        key={spec.label}
                        className={idx % 2 === 0 ? 'bg-surface-alt' : 'bg-surface'}
                      >
                        <th
                          scope="row"
                          className="w-2/5 px-4 py-3.5 font-medium text-ink-muted sm:px-5"
                        >
                          {spec.label}
                        </th>
                        <td className="px-4 py-3.5 font-medium text-ink sm:px-5">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            </FadeIn>

            <FadeIn delay={60}>
            <section className="rounded-3xl border border-line bg-surface-alt p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-normal text-ink">Highlights</h2>
              <ul className="mt-5 space-y-3">
                {property.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald"
                      strokeWidth={1.5}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
            </FadeIn>

            <FadeIn delay={120}>
            <section className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-normal text-ink">Location Advantages</h2>
              <ul className="mt-5 space-y-3">
                {property.locationAdvantages.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald" strokeWidth={1.5} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
            </FadeIn>
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-24">
              <div className="rounded-3xl border border-line bg-surface p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald">
                  Enquire About This Property
                </p>
                <p className="mt-2 font-serif text-2xl font-normal text-ink">
                  {property.keyMetricValue}
                </p>
                <p className="mt-1 text-xs text-ink-subtle">
                  {property.keyMetricLabel} &bull; Direct terms from {siteConfig.companyName}
                </p>

                <div className="mt-6 space-y-3">
                  <Button href={siteConfig.phones.primaryHref} variant="primary" className="w-full">
                    <Phone className="h-4 w-4" strokeWidth={1.5} />
                    Call {siteConfig.phones.primary}
                  </Button>

                  <Button
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="emerald"
                    className="w-full"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                    WhatsApp Enquiry
                  </Button>

                  <Button
                    variant="secondary"
                    onClick={() => onOpenEnquiry(property.title)}
                    className="w-full"
                  >
                    <Calendar className="h-4 w-4 text-emerald" strokeWidth={1.5} />
                    Request Site Visit
                  </Button>
                </div>
              </div>

              <div className="rounded-3xl border border-line bg-surface-alt p-6 text-sm text-ink-muted">
                <p className="font-serif text-lg font-normal text-ink">Hoodi Office</p>
                <p className="mt-2 leading-relaxed">{siteConfig.address}</p>
                <p className="mt-3 text-xs text-ink-subtle">{siteConfig.hours}</p>
              </div>
            </div>
          </aside>
        </div>

        {nextProject && (
          <FadeIn className="mt-14 border-t border-line pt-10 sm:mt-16 sm:pt-12">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald">
                Continue exploring
              </p>
              <h2 className="mt-2 font-serif text-2xl font-normal text-ink sm:text-3xl">
                Next project in {projectCategory}
              </h2>
            </div>
            <div className="mx-auto max-w-5xl">
              <PropertyCard
                property={nextProject}
                projectCategory={projectCategory}
                variant="horizontal"
              />
            </div>
          </FadeIn>
        )}
      </Container>
    </article>
  )
}
