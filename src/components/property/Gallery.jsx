import { useState } from 'react'
import { Expand, Images } from 'lucide-react'
import { Lightbox } from './Lightbox'

export function Gallery({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(null)

  if (!images || images.length === 0) return null

  const primary = images[0]
  const secondary = images.slice(1, 5)
  const extraCount = images.length - 5

  if (images.length === 1) {
    return (
      <>
        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          aria-label={`View ${title} photo 1 in lightbox`}
          className="group relative block aspect-[16/9] max-h-[480px] w-full overflow-hidden rounded-3xl border border-line bg-surface-alt text-left"
        >
          <img
            src={primary.src}
            alt={primary.alt}
            loading="eager"
            className="hover-zoom-img h-full w-full object-cover"
          />
          <span className="absolute bottom-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink">
            <Expand className="h-4 w-4" strokeWidth={1.5} />
          </span>
        </button>

        <Lightbox
          images={images}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onChangeIndex={setActiveIndex}
        />
      </>
    )
  }

  return (
    <>
      <div className="relative grid grid-cols-1 gap-3 lg:h-[460px] lg:grid-cols-12 lg:overflow-hidden">
        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          aria-label={`View ${title} primary photo in lightbox`}
          className="group relative aspect-[16/10] w-full min-h-0 overflow-hidden rounded-3xl border border-line bg-surface-alt text-left lg:col-span-7 lg:aspect-auto lg:h-full"
        >
          <img
            src={primary.src}
            alt={primary.alt}
            loading="eager"
            className="hover-zoom-img h-full w-full object-cover"
          />
          <span className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink opacity-90 transition-opacity group-hover:opacity-100 lg:hidden">
            <Expand className="h-4 w-4" strokeWidth={1.5} />
          </span>
        </button>

        <div
          className={`grid min-h-0 gap-3 lg:col-span-5 lg:h-full ${
            secondary.length === 1
              ? 'grid-cols-1'
              : secondary.length === 2
                ? 'grid-cols-2 lg:grid-cols-1 lg:grid-rows-2'
                : 'grid-cols-2 grid-rows-2'
          }`}
        >
          {secondary.map((img, idx) => {
            const globalIndex = idx + 1
            const isThirdOfThree = secondary.length === 3 && idx === 0

            return (
              <button
                key={`${img.src}-${globalIndex}`}
                type="button"
                onClick={() => setActiveIndex(globalIndex)}
                aria-label={`View ${title} photo ${globalIndex + 1} in lightbox`}
                className={`group relative aspect-[4/3] w-full min-h-0 overflow-hidden rounded-2xl border border-line bg-surface-alt text-left lg:aspect-auto lg:h-full ${
                  isThirdOfThree ? 'col-span-2' : ''
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="hover-zoom-img h-full w-full object-cover"
                />
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-surface-alt lg:absolute lg:bottom-4 lg:right-4"
        >
          <Images className="h-4 w-4 text-emerald" strokeWidth={1.5} />
          <span>
            {extraCount > 0 ? `View all ${images.length} photos` : `View gallery (${images.length})`}
          </span>
        </button>
      </div>

      <Lightbox
        images={images}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </>
  )
}
