'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { testimonials } from '@/lib/site-data'
import { SectionHeading } from './section-heading'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)

  const go = (d: number) => {
    setDir(d)
    setIndex((i) => (i + d + testimonials.length) % testimonials.length)
  }

  const t = testimonials[index]

  return (
    <section className="bg-charcoal py-24 text-ivory sm:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading eyebrow="Guest Stories" title="What Our Guests Say" light />

        <div className="relative mt-16 min-h-[240px]">
          <Quote
            className="mx-auto mb-8 h-10 w-10 text-gold"
            strokeWidth={1}
            aria-hidden="true"
          />
          <AnimatePresence mode="wait" custom={dir}>
            <motion.blockquote
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <div className="mb-6 flex justify-center gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="mx-auto max-w-2xl font-serif text-xl leading-relaxed text-balance text-ivory/90 sm:text-2xl">
                “{t.review}”
              </p>
              <footer className="mt-8">
                <p className="text-base font-medium text-ivory">{t.name}</p>
                <p className="mt-1 text-sm tracking-wide text-ivory/60">{t.location}</p>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => go(-1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-ivory/25 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
            aria-label="Previous review"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setDir(i > index ? 1 : -1)
                  setIndex(i)
                }}
                aria-label={`Go to review ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-8 bg-gold' : 'w-2 bg-ivory/30 hover:bg-ivory/50'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-ivory/25 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
            aria-label="Next review"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
