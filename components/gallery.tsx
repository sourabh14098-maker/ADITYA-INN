'use client'

import { useEffect, useState, useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { galleryImages, galleryCategories } from '@/lib/site-data'
import { SectionHeading } from './section-heading'
import { cn } from '@/lib/utils'

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [active, setActive] = useState<number | null>(null)

  const filteredImages = useMemo(() => {
    if (selectedCategory === 'All') return galleryImages
    return galleryImages.filter((img) => img.category.toLowerCase() === selectedCategory.toLowerCase())
  }, [selectedCategory])

  const close = () => setActive(null)
  const next = () =>
    setActive((i) => (i === null ? i : (i + 1) % filteredImages.length))
  const prev = () =>
    setActive((i) => (i === null ? i : (i - 1 + filteredImages.length) % filteredImages.length))

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [active, filteredImages])

  return (
    <section id="gallery" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        eyebrow="Gallery"
        title="Explore THE GRAND AURELIA"
        subtitle="A glimpse into our rooms, interiors, dining and quiet corners waiting to be discovered."
      />

      {/* Category Filter Tabs */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {galleryCategories.map((cat) => {
          const isActive = selectedCategory === cat
          return (
            <button
              type="button"
              key={cat}
              onClick={() => {
                setSelectedCategory(cat)
                setActive(null)
              }}
              className={cn(
                'rounded-xs px-4 py-2 text-xs font-medium tracking-[0.15em] uppercase transition-all duration-300',
                isActive
                  ? 'bg-charcoal text-ivory shadow-xs'
                  : 'bg-secondary/60 text-foreground/75 hover:bg-secondary hover:text-foreground',
              )}
            >
              {cat}
            </button>
          )
        })}
      </div>

      {/* Masonry / Grid */}
      <motion.div
        layout
        className="mt-12 grid auto-rows-[220px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
      >
        <AnimatePresence>
          {filteredImages.map((img, i) => (
            <motion.button
              type="button"
              layout
              key={img.src + i}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                'group relative overflow-hidden rounded-md bg-charcoal/5 focus:outline-none focus:ring-2 focus:ring-gold',
                img.span === 'tall' && 'row-span-2',
                img.span === 'wide' && 'col-span-2',
              )}
              aria-label={`Open ${img.alt}`}
            >
              <img
                src={img.src || '/placeholder.svg'}
                alt={img.alt}
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-108"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="p-4 text-[0.65rem] font-medium tracking-[0.25em] text-ivory uppercase">
                  {img.category} — {img.alt}
                </span>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {active !== null && filteredImages[active] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-sm"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={close}
              className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-xs text-ivory/80 transition-colors hover:bg-white/10 hover:text-ivory"
              aria-label="Close image viewer"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Previous Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                prev()
              }}
              className="absolute left-4 inline-flex h-11 w-11 items-center justify-center rounded-xs text-ivory/80 transition-colors hover:bg-white/10 hover:text-ivory sm:left-8"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-7 w-7" />
            </button>

            {/* Lightbox Image */}
            <motion.figure
              key={active}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[85vh] max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredImages[active].src || '/placeholder.svg'}
                alt={filteredImages[active].alt}
                className="max-h-[78vh] w-full rounded-md object-contain shadow-2xl"
              />
              <figcaption className="mt-4 text-center text-xs tracking-wider text-ivory/75 uppercase">
                {filteredImages[active].category} — {filteredImages[active].alt} ({active + 1} of {filteredImages.length})
              </figcaption>
            </motion.figure>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                next()
              }}
              className="absolute right-4 inline-flex h-11 w-11 items-center justify-center rounded-xs text-ivory/80 transition-colors hover:bg-white/10 hover:text-ivory sm:right-8"
              aria-label="Next image"
            >
              <ChevronRight className="h-7 w-7" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

