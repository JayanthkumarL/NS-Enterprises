import { siteConfig } from '../../data/siteConfig'
import { scrollToSection } from '../../hooks/useSmoothScroll'
import { Hero09 } from '../ui/Hero09'

const HERO_IMAGE_URL =
  'https://cdn.21st.dev/assets/mirror/8d/8d6b8927fc5fd13f2c538f74a7e6ee2ad417f81122087ce36345c92a73400b33.jpg'

export function HeroSection() {
  return (
    <Hero09
      eyebrow={`Since ${siteConfig.establishedYear}`}
      title="Building trust in Bangalore"
      titleLine2="for over 30 years."
      description={`${siteConfig.tagline}. Offering warehouses, fitted spaces, build-to-suit sites, and prime land across Bangalore.`}
      ctaLabel="Explore Projects"
      onCtaClick={() => scrollToSection('featured-properties')}
      heroImage={HERO_IMAGE_URL}
      heroAlt="Modern architectural showcase for N.S. Enterprises in Bangalore"
      animation="subtle"
    />
  )
}
