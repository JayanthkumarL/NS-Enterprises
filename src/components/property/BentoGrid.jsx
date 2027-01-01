import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { Button } from '../ui/Button'
import { PropertyCard } from './PropertyCard'

function getBentoLayout(index, total) {
  if (total === 7) {
    const layout7 = [
      { span: 'lg:col-span-7', variant: 'horizontal' },
      { span: 'lg:col-span-5', variant: 'vertical' },
      { span: 'lg:col-span-4', variant: 'vertical' },
      { span: 'lg:col-span-4', variant: 'vertical' },
      { span: 'lg:col-span-4', variant: 'vertical' },
      { span: 'lg:col-span-5', variant: 'vertical' },
      { span: 'lg:col-span-7', variant: 'horizontal' },
    ]
    return layout7[index]
  }

  if (total === 6) {
    const layout6 = [
      { span: 'lg:col-span-7', variant: 'horizontal' },
      { span: 'lg:col-span-5', variant: 'vertical' },
      { span: 'lg:col-span-4', variant: 'vertical' },
      { span: 'lg:col-span-4', variant: 'vertical' },
      { span: 'lg:col-span-4', variant: 'vertical' },
      { span: 'lg:col-span-12', variant: 'spotlight' },
    ]
    return layout6[index]
  }

  return { span: '', variant: 'vertical' }
}

export function BentoGrid({ items, projectCategory, isUnfilteredAll, onReset }) {
  const reduced = useReducedMotion()

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-line bg-surface p-10 text-center sm:p-14">
        <p className="font-serif text-2xl text-ink">No matching properties found</p>
        <p className="mt-2 text-sm text-ink-muted">
          Try clearing your category, property type, or location filters to view all active listings.
        </p>
        <div className="mt-6">
          <Button variant="secondary" onClick={onReset}>
            <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
            Reset filters
          </Button>
        </div>
      </div>
    )
  }

  const useBento = isUnfilteredAll && (items.length === 6 || items.length === 7)

  return (
    <motion.div
      layout={!reduced}
      className={
        useBento
          ? 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12 lg:items-stretch'
          : 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:items-stretch'
      }
    >
      <AnimatePresence mode="popLayout">
        {items.map((property, index) => {
          const layout = useBento
            ? getBentoLayout(index, items.length)
            : { span: '', variant: 'vertical' }

          return (
            <motion.div
              key={property.slug}
              layout={!reduced}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
              className={`h-full ${layout.span}`}
            >
              <PropertyCard
                property={property}
                projectCategory={projectCategory}
                variant={layout.variant}
              />
            </motion.div>
          )
        })}
      </AnimatePresence>
    </motion.div>
  )
}
