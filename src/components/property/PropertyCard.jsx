import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { Badge } from '../ui/Badge'

export function PropertyCard({
  property,
  projectCategory = 'All',
  variant = 'vertical',
  className = '',
}) {
  const cover = property.gallery[0]
  const isHorizontal = variant === 'horizontal'
  const isSpotlight = variant === 'spotlight'
  const returnCategory =
    projectCategory !== 'All' && property.categories.includes(projectCategory)
      ? projectCategory
      : property.categories[0] || property.category
  if (isHorizontal || isSpotlight) {
    return (
      <article
        className={`group h-full overflow-hidden rounded-3xl border border-line bg-surface transition-colors hover:border-ink-subtle/40 ${className}`}
      >
        <Link
          to={`/properties/${property.slug}`}
          state={{ projectCategory: returnCategory }}
          className={`grid h-full grid-cols-1 ${
            isSpotlight ? 'lg:grid-cols-12' : 'md:grid-cols-12'
          }`}
        >
          <div
            className={`relative overflow-hidden bg-surface-alt ${
              isSpotlight
                ? 'aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:h-full lg:min-h-[320px] lg:max-h-[400px]'
                : 'aspect-[16/10] md:col-span-6 md:aspect-auto md:h-full md:min-h-[300px] md:max-h-[420px]'
            }`}
          >
            <img
              src={cover.src}
              alt={cover.alt}
              loading="lazy"
              className="hover-zoom-img h-full w-full object-cover"
            />
          </div>

          <div
            className={`flex flex-col justify-between p-6 sm:p-8 ${
              isSpotlight ? 'lg:col-span-5' : 'md:col-span-6'
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="emerald">{property.category}</Badge>
                <span className="text-xs font-medium text-ink-subtle">{property.propertyType}</span>
              </div>

              <h3 className="mt-4 font-serif text-2xl font-normal leading-snug text-ink sm:text-[26px]">
                {property.title}
              </h3>

              <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-subtle">
                <MapPin className="h-4 w-4 shrink-0 text-emerald" strokeWidth={1.5} />
                <span>{property.location}, Bangalore</span>
              </p>

              <p className="mt-4 text-sm leading-relaxed text-ink-muted">{property.summary}</p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-ink-subtle">
                  {property.keyMetricLabel}
                </p>
                <p className="font-serif text-lg text-ink">{property.keyMetricValue}</p>
              </div>
              <span className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-line px-4 text-sm font-medium text-ink transition-colors group-hover:border-navy group-hover:bg-navy group-hover:text-surface">
                View details
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </span>
            </div>
          </div>
        </Link>
      </article>
    )
  }

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-colors hover:border-ink-subtle/40 ${className}`}
    >
      <Link
        to={`/properties/${property.slug}`}
        state={{ projectCategory: returnCategory }}
        className="flex h-full flex-col"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
          <img
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            className="hover-zoom-img h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="emerald">{property.category}</Badge>
              <span className="text-xs font-medium text-ink-subtle">{property.propertyType}</span>
            </div>

            <h3 className="mt-4 font-serif text-xl font-normal leading-snug text-ink sm:text-2xl">
              {property.title}
            </h3>

            <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-subtle">
              <MapPin className="h-4 w-4 shrink-0 text-emerald" strokeWidth={1.5} />
              <span>{property.location}, Bangalore</span>
            </p>

            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{property.summary}</p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-ink-subtle">
                {property.keyMetricLabel}
              </p>
              <p className="font-serif text-base text-ink">{property.keyMetricValue}</p>
            </div>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors group-hover:border-navy group-hover:bg-navy group-hover:text-surface">
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}
