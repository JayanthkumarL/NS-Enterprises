import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import Lenis from 'lenis'

const HEADER_OFFSET = -96

export function usePrefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useSmoothScroll() {
  const lenisRef = useRef(null)
  const location = useLocation()
  const navigationType = useNavigationType()
  const previousPathRef = useRef(location.pathname)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      lenisRef.current = null
      return undefined
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.1,
      wheelMultiplier: 0.9,
      autoRaf: false,
    })

    lenisRef.current = lenis
    window.__lenis = lenis

    let rafId = 0
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      if (window.__lenis === lenis) {
        delete window.__lenis
      }
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const returningFromProperty =
      navigationType === 'POP' &&
      location.pathname === '/' &&
      previousPathRef.current.startsWith('/properties/')
    const targetId = location.hash
      ? location.hash.slice(1)
      : returningFromProperty
        ? 'featured-properties'
        : null
    previousPathRef.current = location.pathname

    if (targetId) {
      let frameId = 0
      let attempts = 0

      function scrollWhenAvailable() {
        const el = document.getElementById(targetId)
        if (el && lenisRef.current && !reducedMotion) {
          lenisRef.current.scrollTo(el, { offset: HEADER_OFFSET, duration: 1.05 })
        } else if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET
          window.scrollTo({ top, behavior: 'auto' })
        } else if (attempts < 60) {
          attempts += 1
          frameId = requestAnimationFrame(scrollWhenAvailable)
        }
      }

      frameId = requestAnimationFrame(scrollWhenAvailable)
      return () => cancelAnimationFrame(frameId)
    }

    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(0, { duration: 0.85 })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    return undefined
  }, [location.pathname, location.hash, navigationType])
}

export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (window.__lenis && !reducedMotion) {
    window.__lenis.scrollTo(el, { offset: HEADER_OFFSET, duration: 1.05 })
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET
    window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' })
  }
}

export function scrollToTop({ smooth = true } = {}) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (window.__lenis && !reducedMotion && smooth) {
    window.__lenis.scrollTo(0, { duration: 0.85 })
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }
}

export function useScrollLock(isLocked) {
  useEffect(() => {
    if (!isLocked) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (window.__lenis) {
      window.__lenis.stop()
    }
    return () => {
      document.body.style.overflow = previousOverflow
      if (window.__lenis) {
        window.__lenis.start()
      }
    }
  }, [isLocked])
}
