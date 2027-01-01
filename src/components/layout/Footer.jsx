import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import { scrollToSection, scrollToTop } from '../../hooks/useSmoothScroll'
import { Container } from '../ui/Container'
import { BrandLogo } from '../ui/BrandLogo'

export function Footer({ onSelectFilter }) {
  const location = useLocation()
  const navigate = useNavigate()

  function handlePortfolioNav(filterValue) {
    if (onSelectFilter) onSelectFilter(filterValue)
    if (location.pathname === '/') {
      scrollToSection('featured-properties')
    } else {
      navigate('/#featured-properties', { state: { filter: filterValue } })
    }
  }

  function handleHomeNav() {
    if (onSelectFilter) onSelectFilter('All')
    navigate('/', { replace: true })
    scrollToTop()
  }

  return (
    <footer className="border-t border-line bg-surface-alt pb-12 pt-16 lg:pt-20">
      <Container>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              onClick={(event) => {
                event.preventDefault()
                handleHomeNav()
              }}
              className="inline-flex items-center gap-3"
            >
              <BrandLogo
                src="/ns-horizontal.png"
                className="h-14 max-w-[290px] sm:h-16 sm:max-w-[340px]"
                imageClassName="h-14 w-auto max-w-full sm:h-16"
              />
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-muted">
              Serving East Bangalore since {siteConfig.establishedYear} with commercial rentals,
              customizable build-to-suit sites, and strategic land parcels.
            </p>
            {siteConfig.reraNumber && (
              <p className="mt-3 text-xs text-ink-subtle">RERA: {siteConfig.reraNumber}</p>
            )}
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-emerald">
              Projects &amp; Company
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => handlePortfolioNav('All')}
                  className="inline-flex min-h-[40px] items-center text-ink-muted transition-colors hover:text-ink"
                >
                  All Projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handlePortfolioNav('Rent')}
                  className="inline-flex min-h-[40px] items-center text-ink-muted transition-colors hover:text-ink"
                >
                  Commercial Rent
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handlePortfolioNav('Build-to-Suit')}
                  className="inline-flex min-h-[40px] items-center text-ink-muted transition-colors hover:text-ink"
                >
                  Build-to-Suit Sites
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handlePortfolioNav('Sale')}
                  className="inline-flex min-h-[40px] items-center text-ink-muted transition-colors hover:text-ink"
                >
                  Land for Sale
                </button>
              </li>
              <li>
                <Link
                  to="/about"
                  className="inline-flex min-h-[40px] items-center text-ink-muted transition-colors hover:text-ink"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/about#office"
                  className="inline-flex min-h-[40px] items-center text-ink-muted transition-colors hover:text-ink"
                >
                  Hoodi Office
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-emerald">
              Hoodi Office
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-muted">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald" strokeWidth={1.5} />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald" strokeWidth={1.5} />
                <div className="flex flex-col gap-1">
                  <a href={siteConfig.phones.primaryHref} className="hover:text-ink">
                    {siteConfig.phones.primary}
                  </a>
                  <a href={siteConfig.phones.secondaryHref} className="hover:text-ink">
                    {siteConfig.phones.secondary}
                  </a>
                </div>
              </li>
              {siteConfig.email && (
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-emerald" strokeWidth={1.5} />
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-ink">
                    {siteConfig.email}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald" strokeWidth={1.5} />
                <span>{siteConfig.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.
          </p>
          <p>{siteConfig.locationShort}</p>
        </div>
      </Container>
    </footer>
  )
}
