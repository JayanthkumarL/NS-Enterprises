import { Search } from 'lucide-react'
import { FILTER_CATEGORIES } from '../../data/properties'
import { Button } from '../ui/Button'

export function SearchBar({
  category,
  propertyType,
  location,
  propertyTypes,
  locations,
  onCategoryChange,
  onPropertyTypeChange,
  onLocationChange,
  onSubmit,
}) {
  function handleSubmit(e) {
    e.preventDefault()
    onSubmit()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-line bg-surface p-4 sm:p-5"
      aria-label="Quick property search"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-end lg:gap-4">
        <div className="lg:col-span-3">
          <label
            htmlFor="search-category"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-subtle"
          >
            Category
          </label>
          <select
            id="search-category"
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="min-h-[48px] w-full rounded-2xl border border-line bg-surface-alt px-4 text-sm text-ink focus:border-emerald focus:bg-surface focus:outline-none"
          >
            {FILTER_CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item === 'All' ? 'All Categories' : item}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-4">
          <label
            htmlFor="search-type"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-subtle"
          >
            Property Type
          </label>
          <select
            id="search-type"
            value={propertyType}
            onChange={(e) => onPropertyTypeChange(e.target.value)}
            className="min-h-[48px] w-full rounded-2xl border border-line bg-surface-alt px-4 text-sm text-ink focus:border-emerald focus:bg-surface focus:outline-none"
          >
            <option value="All">All Property Types</option>
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-3">
          <label
            htmlFor="search-location"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-subtle"
          >
            Location
          </label>
          <select
            id="search-location"
            value={location}
            onChange={(e) => onLocationChange(e.target.value)}
            className="min-h-[48px] w-full rounded-2xl border border-line bg-surface-alt px-4 text-sm text-ink focus:border-emerald focus:bg-surface focus:outline-none"
          >
            <option value="All">All Locations</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2 lg:col-span-2">
          <Button type="submit" variant="primary" className="w-full">
            <Search className="h-4 w-4" strokeWidth={1.5} />
            Find
          </Button>
        </div>
      </div>
    </form>
  )
}
