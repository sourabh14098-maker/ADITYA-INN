'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { galleryImages } from '@/lib/site-data'
import { SectionHeading } from './section-heading'
import { cn } from '@/lib/utils'

export function Gallery() {
  const [active, setActive] = useState<number | null>(null)

  const close = () => setActive(null)
  const next = () => setActive((i) => (i === null ? i : (i + 1) % galleryImages.length))
  const prev = () =>
    setActive((i) => (i === null ? i : (i - 1 + galleryImages.length) % galleryImages.length))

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
  }, [active])

  return (
    <section id="gallery" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        eyebrow="Gallery"
        title="Explore ADITYA INN"
        subtitle="A glimpse into our rooms, interiors, dining and quiet corners waiting to be discovered."
      />

      <div className="mt-16 grid auto-rows-[220px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {galleryImages.map((img, i) => (
          <motion.button
            type="button"
            key={img.src + i}
            onClick={() => setActive(i)}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'group relative overflow-hidden rounded-md',
              img.span === 'tall' && 'row-span-2',
              img.span === 'wide' && 'col-span-2',
            )}
            aria-label={`Open ${img.alt}`}
          >
            <img
              src={img.src || '/placeholder.svg'}
              alt={img.alt}
              className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <span className="p-4 text-xs font-medium tracking-[0.25em] text-ivory uppercase">
                {img.category}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/95 p-4"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
          >
            <button
              type="button"
              onClick={close}
              className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-sm text-ivory/80 transition-colors hover:bg-white/10 hover:text-ivory"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                prev()
              }}
              className="absolute left-4 inline-flex h-11 w-11 items-center justify-center rounded-sm text-ivory/80 transition-colors hover:bg-white/10 hover:text-ivory sm:left-8"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-7 w-7" />
            </button>

            <motion.figure
              key={active}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[85vh] max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryImages[active].src || '/placeholder.svg'}
                alt={galleryImages[active].alt}
                className="max-h-[80vh] w-full rounded-md object-contain"
              />
              <figcaption className="mt-3 text-center text-sm tracking-wide text-ivory/70">
                {galleryImages[active].category} — {galleryImages[active].alt}
              </figcaption>
            </motion.figure>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                next()
              }}
              className="absolute right-4 inline-flex h-11 w-11 items-center justify-center rounded-sm text-ivory/80 transition-colors hover:bg-white/10 hover:text-ivory sm:right-8"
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
