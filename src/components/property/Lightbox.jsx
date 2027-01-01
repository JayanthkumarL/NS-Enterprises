import { useCallback, useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useScrollLock } from '../../hooks/useSmoothScroll'

export function Lightbox({ images, activeIndex, onClose, onChangeIndex }) {
  const reduced = useReducedMotion()
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < images.length
  useScrollLock(isOpen)

  const touchStartX = useRef(null)

  const handlePrev = useCallback(() => {
    if (!isOpen) return
    onChangeIndex((activeIndex - 1 + images.length) % images.length)
  }, [isOpen, activeIndex, images.length, onChangeIndex])

  const handleNext = useCallback(() => {
    if (!isOpen) return
    onChangeIndex((activeIndex + 1) % images.length)
  }, [isOpen, activeIndex, images.length, onChangeIndex])

  useEffect(() => {
    if (!isOpen) return undefined
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') handlePrev()
      if (e.key === 'ArrowRight') handleNext()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose, handlePrev, handleNext])

  function handleTouchStart(e) {
    touchStartX.current = e.touches[0].clientX
  }

  function handleTouchEnd(e) {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < 40) return
    if (delta > 0) {
      handlePrev()
    } else {
      handleNext()
    }
  }

  const current = isOpen ? images[activeIndex] : null

  return (
    <AnimatePresence>
      {isOpen && current && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between bg-navy/95 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="flex items-center justify-between text-surface">
            <span className="text-sm font-medium">
              {activeIndex + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-surface/20 text-surface transition-colors hover:bg-surface/10"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="relative mx-auto flex w-full max-w-5xl flex-1 items-center justify-center py-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-surface/20 text-surface transition-colors hover:bg-surface/10 sm:inline-flex"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <motion.div
              key={current.src}
              initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduced ? 0 : 0.2 }}
              className="mx-auto max-h-[75vh] w-full max-w-4xl overflow-hidden rounded-3xl bg-surface px-0 sm:mx-4"
            >
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[75vh] w-full object-contain"
              />
            </motion.div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-surface/20 text-surface transition-colors hover:bg-surface/10 sm:inline-flex"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="flex flex-col items-center gap-3 text-center text-surface/90">
            <p className="text-sm">{current.alt}</p>
            <div className="flex items-center gap-3 sm:hidden">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-surface/20 text-surface"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-surface/20 text-surface"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      )}
    </AnimatePresence>
  )
}
