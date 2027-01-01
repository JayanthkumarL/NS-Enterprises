import { FILTER_CATEGORIES } from '../../data/properties'

export function FilterPills({ activeFilter, onChange, properties, className = '' }) {
  function getCount(category) {
    if (category === 'All') return properties.length
    return properties.filter((item) => item.categories.includes(category)).length
  }

  return (
    <div
      role="tablist"
      aria-label="Filter properties by category"
      className={`flex flex-wrap items-center justify-start gap-2.5 lg:justify-end ${className}`}
    >
      {FILTER_CATEGORIES.map((category) => {
        const isActive = activeFilter === category
        const count = getCount(category)
        return (
          <button
            key={category}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(category)}
            className={`inline-flex min-h-[48px] items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors ${
              isActive
                ? 'border-navy bg-navy text-surface'
                : 'border-line bg-surface text-ink-muted hover:bg-surface-alt hover:text-ink'
            }`}
          >
            <span>{category}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                isActive ? 'bg-surface/15 text-surface' : 'bg-surface-alt text-ink-subtle'
              }`}
            >
              {count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
