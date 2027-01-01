import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MapPin, Phone, X } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import { useScrollLock } from '../../hooks/useSmoothScroll'
import { Button } from '../ui/Button'
import { BrandLogo } from '../ui/BrandLogo'

export function MobileDrawer({ isOpen, onClose, navItems, onPortfolioNav, onHomeNav, onOpenEnquiry }) {
  const reduced = useReducedMotion()
  useScrollLock(isOpen)

  useEffect(() => {
    if (!isOpen) return undefined
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy/40"
          />

          <motion.aside
            initial={reduced ? { opacity: 1 } : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, x: 24 }}
            transition={{ duration: reduced ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-sm flex-col justify-between overflow-y-auto rounded-3xl border border-line bg-surface p-6"
          >
            <div>
              <div className="flex items-center justify-between border-b border-line pb-4">
                <div className="flex items-center gap-3">
                  <Link
                    to="/"
                    onClick={(event) => {
                      event.preventDefault()
                      onHomeNav?.()
                      onClose()
                    }}
                    aria-label="N.S. Enterprises home"
                    className="rounded-full"
                  >
                    <BrandLogo
                      src="/ns-horizontal.png"
                      className="h-11 max-w-[230px]"
                      imageClassName="h-11 w-auto max-w-full"
                    />
                  </Link>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line text-ink-muted hover:bg-surface-alt hover:text-ink"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              <nav aria-label="Mobile menu links" className="mt-6 flex flex-col gap-1">
                {navItems.map((item) =>
                  item.type === 'filter' ? (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => onPortfolioNav(item.value)}
                      className="flex min-h-[48px] w-full items-center rounded-2xl px-4 text-left text-base font-medium text-ink transition-colors hover:bg-surface-alt"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={onClose}
                      className="flex min-h-[48px] w-full items-center rounded-2xl px-4 text-base font-medium text-ink transition-colors hover:bg-surface-alt"
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </nav>
            </div>

            <div className="mt-8 space-y-4 border-t border-line pt-6">
              <div className="space-y-2 text-sm text-ink-muted">
                <a
                  href={siteConfig.phones.primaryHref}
                  className="flex min-h-[48px] items-center gap-3 rounded-2xl border border-line px-4 font-medium text-ink hover:bg-surface-alt"
                >
                  <Phone className="h-4 w-4 text-emerald" strokeWidth={1.5} />
                  <span>{siteConfig.phones.primary}</span>
                </a>
                <div className="flex items-start gap-2.5 px-1 pt-1 text-xs leading-relaxed text-ink-subtle">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald" strokeWidth={1.5} />
                  <span>{siteConfig.address}</span>
                </div>
              </div>

              <Button variant="primary" onClick={onOpenEnquiry} className="w-full">
                Enquire Now
              </Button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
