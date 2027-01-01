import { useMemo, useState } from 'react'
import { AboutSection } from '../components/home/AboutSection'
import { CtaSection } from '../components/home/CtaSection'
import { HeroSection } from '../components/home/HeroSection'
import { ProjectsSection } from '../components/home/ProjectsSection'
import { ProcessSection } from '../components/home/ProcessSection'
import Principles from '../components/home/Principles'
import { WhySection } from '../components/home/WhySection'
import { properties } from '../data/properties'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export default function Home({ activeCategory, onCategoryChange, onOpenEnquiry }) {
  const [propertyType, setPropertyType] = useState('All')
  const [locationFilter, setLocationFilter] = useState('All')

  useDocumentMeta({
    title:
      'N.S. Enterprises | Promoters & Land Developers — Hoodi, Bangalore',
    description:
      'Building trust in Bangalore for 30+ years. Commercial rentals at Hoodi Circle and ITPL, a fitted salon for sale, and customizable build-to-suit sites across East Bangalore.',
  })

  const filteredProperties = useMemo(() => {
    return properties.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.categories.includes(activeCategory)
      const matchesType = propertyType === 'All' || item.propertyType === propertyType
      const matchesLocation = locationFilter === 'All' || item.location === locationFilter
      return matchesCategory && matchesType && matchesLocation
    })
  }, [activeCategory, propertyType, locationFilter])

  const isUnfilteredAll =
    activeCategory === 'All' &&
    propertyType === 'All' &&
    locationFilter === 'All'

  function handleReset() {
    onCategoryChange('All')
    setPropertyType('All')
    setLocationFilter('All')
  }

  return (
    <>
      <HeroSection />
      <Principles />
      <ProjectsSection
        properties={properties}
        filteredProperties={filteredProperties}
        activeCategory={activeCategory}
        onCategoryChange={onCategoryChange}
        isUnfilteredAll={isUnfilteredAll}
        onReset={handleReset}
      />
      <AboutSection />
      <WhySection />
      <ProcessSection />
      <CtaSection onOpenEnquiry={onOpenEnquiry} />
    </>
  )
}
