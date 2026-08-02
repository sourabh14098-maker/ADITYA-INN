'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Users, BedDouble, Maximize, Check, ChevronLeft, ChevronRight } from 'lucide-react'
import type { Room } from '@/lib/site-data'

type RoomModalProps = {
  room: Room | null
  onClose: () => void
}

export function RoomModal({ room, onClose }: RoomModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  useEffect(() => {
    setActiveImageIndex(0)
  }, [room])

  useEffect(() => {
    if (!room) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [room, onClose])

  if (!room) return null

  const galleryImages = room.gallery && room.gallery.length > 0 ? room.gallery : [room.image]

  const handleBookNow = () => {
    onClose()
    const bookingElem = document.getElementById('booking')
    if (bookingElem) {
      bookingElem.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 bg-charcoal/80 backdrop-blur-sm"
          onClick={onClose}
          aria-hidden="true"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-md border border-border/80 bg-card shadow-2xl lg:flex-row"
          role="dialog"
          aria-modal="true"
          aria-label={`${room.name} details`}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close room details"
            className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-xs bg-charcoal/60 text-ivory backdrop-blur-md transition-colors hover:bg-gold hover:text-accent-foreground"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Left: Image Gallery */}
          <div className="relative flex flex-col lg:w-1/2">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal/10 lg:aspect-auto lg:h-full">
              <img
                src={galleryImages[activeImageIndex] || room.image}
                alt={`${room.name} view ${activeImageIndex + 1}`}
                className="h-full w-full object-cover transition-all duration-500"
              />

              {galleryImages.length > 1 && (
                <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIndex((prev) =>
                        prev === 0 ? galleryImages.length - 1 : prev - 1,
                      )
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-xs bg-charcoal/60 text-ivory backdrop-blur-sm transition-colors hover:bg-gold hover:text-accent-foreground"
                    aria-label="Previous room image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIndex((prev) => (prev + 1) % galleryImages.length)
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-xs bg-charcoal/60 text-ivory backdrop-blur-sm transition-colors hover:bg-gold hover:text-accent-foreground"
                    aria-label="Next room image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>

            {/* Thumbnail Strip */}
            {galleryImages.length > 1 && (
              <div className="flex gap-2 bg-charcoal/90 p-3 overflow-x-auto">
                {galleryImages.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-xs transition-opacity ${
                      idx === activeImageIndex
                        ? 'ring-2 ring-gold opacity-100'
                        : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Room Specs & Description */}
          <div className="flex flex-1 flex-col overflow-y-auto p-6 sm:p-8">
            <span className="text-[0.65rem] font-medium tracking-[0.3em] text-gold uppercase">
              Sanctuary of Comfort
            </span>
            <h3 className="mt-1 font-serif text-2xl text-foreground sm:text-3xl">{room.name}</h3>

            {/* Price Badge */}
            <div className="mt-4 flex items-baseline gap-2 border-b border-border/60 pb-4">
              <span className="font-serif text-3xl font-normal text-charcoal">
                ₹{room.price.toLocaleString('en-IN')}
              </span>
              <span className="text-xs tracking-wider text-muted-foreground uppercase">
                / night (excl. taxes)
              </span>
            </div>

            {/* Room Features Grid */}
            <div className="my-5 grid grid-cols-3 gap-4 rounded-xs bg-secondary/50 p-4 text-xs text-foreground/90">
              <div className="flex flex-col items-center gap-1.5 text-center">
                <Users className="h-4 w-4 text-gold" />
                <span className="font-medium">{room.capacity}</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 text-center border-x border-border/60">
                <BedDouble className="h-4 w-4 text-gold" />
                <span className="font-medium">{room.bed}</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 text-center">
                <Maximize className="h-4 w-4 text-gold" />
                <span className="font-medium">{room.size}</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {room.longDescription || room.description}
            </p>

            {/* Included Amenities List */}
            <div className="mt-6">
              <h4 className="text-xs font-medium tracking-[0.2em] text-foreground uppercase">
                Room Amenities
              </h4>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-foreground/80">
                {room.amenities.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-gold shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Modal Action Footer */}
            <div className="mt-8 pt-4 border-t border-border/60 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleBookNow}
                className="rounded-xs bg-gold px-7 py-3 text-xs font-medium tracking-[0.15em] text-accent-foreground uppercase transition-colors hover:bg-charcoal hover:text-ivory"
              >
                Book This Room
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
