import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, Phone } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import { scrollToSection, scrollToTop } from '../../hooks/useSmoothScroll'
import { Button } from '../ui/Button'
import { BrandLogo } from '../ui/BrandLogo'
import { MobileDrawer } from './MobileDrawer'

export function Header({ onSelectFilter, onOpenEnquiry }) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  function handlePortfolioNav(filterValue) {
    setDrawerOpen(false)
    if (onSelectFilter) {
      onSelectFilter(filterValue)
    }
    if (location.pathname === '/') {
      scrollToSection('featured-properties')
    } else {
      navigate('/#featured-properties', { state: { filter: filterValue } })
    }
  }

  function handleHomeNav() {
    setDrawerOpen(false)
    if (onSelectFilter) {
      onSelectFilter('All')
    }
    navigate('/', { replace: true })
    scrollToTop()
  }

  const navItems = [
    { label: 'Buy', type: 'filter', value: 'Sale' },
    { label: 'Rent', type: 'filter', value: 'Rent' },
    { label: 'Build-to-Suit', type: 'filter', value: 'Build-to-Suit' },
    { label: 'Projects', type: 'filter', value: 'All' },
    { label: 'About', type: 'route', to: '/about' },
    { label: 'Office', type: 'route', to: '/about#office' },
  ]

  function isActiveRoute(to) {
    if (to === '/about') return location.pathname === '/about' && location.hash !== '#office'
    if (to === '/about#office') return location.pathname === '/about' && location.hash === '#office'
    return false
  }

  return (
    <>
      <header className="sticky top-4 z-40 mx-auto w-full max-w-site px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 rounded-full border border-line/80 bg-surface/75 px-3.5 py-2 shadow-[0_8px_30px_rgba(11,37,69,0.06)] backdrop-blur-xl sm:px-5">
          <Link
            to="/"
            onClick={(event) => {
              event.preventDefault()
              handleHomeNav()
            }}
            className="flex min-h-[48px] shrink-0 items-center rounded-full pr-1 text-ink transition-opacity hover:opacity-85"
            aria-label={`${siteConfig.companyName} home`}
          >
            <BrandLogo
              src="/ns-horizontal.png"
              className="h-10 max-w-[195px] sm:h-12 sm:max-w-[260px] lg:h-[52px] lg:max-w-[280px]"
              imageClassName="h-10 w-auto max-w-full sm:h-12 lg:h-[52px]"
            />
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 xl:flex">
            {navItems.map((item) =>
              item.type === 'filter' ? (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handlePortfolioNav(item.value)}
                  className="min-h-[48px] rounded-full px-3.5 text-sm font-medium text-ink-muted transition-colors hover:bg-surface-alt hover:text-ink"
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`inline-flex min-h-[48px] items-center rounded-full px-3.5 text-sm font-medium transition-colors ${
                    isActiveRoute(item.to)
                      ? 'bg-emerald-soft text-emerald'
                      : 'text-ink-muted hover:bg-surface-alt hover:text-ink'
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={siteConfig.phones.primaryHref}
              className="hidden min-h-[48px] items-center gap-2 rounded-full px-3 text-sm font-medium text-ink transition-colors hover:bg-surface-alt md:inline-flex"
            >
              <Phone className="h-4 w-4 text-emerald" strokeWidth={1.5} />
              <span>{siteConfig.phones.primary}</span>
            </a>

            <Button
              variant="primary"
              onClick={() => onOpenEnquiry('')}
              className="hidden px-5 sm:inline-flex"
            >
              Enquire
            </Button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-surface-alt xl:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        navItems={navItems}
        onPortfolioNav={handlePortfolioNav}
        onHomeNav={handleHomeNav}
        onOpenEnquiry={() => {
          setDrawerOpen(false)
          onOpenEnquiry('')
        }}
      />
    </>
  )
}
