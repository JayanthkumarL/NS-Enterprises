import { BentoGrid } from '../property/BentoGrid'
import { FilterPills } from '../property/FilterPills'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function ProjectsSection({
  properties,
  filteredProperties,
  activeCategory,
  onCategoryChange,
  isUnfilteredAll,
  onReset,
}) {
  return (
    <section id="featured-properties" className="section-pad border-y border-line/70 bg-surface-alt/70">
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(520px,0.78fr)] lg:gap-10">
          <div>
            <SectionHeading
              eyebrow="Projects"
              title="Selected commercial &amp; land opportunities"
              description="Warehouses, fitted retail spaces, customizable build-to-suit sites, and land parcels across East Bangalore."
              className="max-w-3xl"
            />
          </div>

          <div className="lg:flex lg:justify-end">
            <FilterPills
              activeFilter={activeCategory}
              onChange={onCategoryChange}
              properties={properties}
              className="lg:max-w-[560px]"
            />
          </div>
        </div>

        <div className="mt-10 lg:mt-12">
          <BentoGrid
            items={filteredProperties}
            projectCategory={activeCategory}
            isUnfilteredAll={isUnfilteredAll}
            onReset={onReset}
          />
        </div>
      </Container>
    </section>
  )
}
