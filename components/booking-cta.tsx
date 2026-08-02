'use client'

import { motion } from 'framer-motion'

export function BookingCTA() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/gallery-pool.png"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/80" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-6 py-24 text-center sm:py-32">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-3xl leading-tight text-balance text-ivory sm:text-5xl"
        >
          Your Perfect Stay Awaits
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-pretty text-ivory/80 sm:text-lg"
        >
          Book your stay at ADITYA INN and experience comfort with genuine hospitality.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href="#booking"
            className="mt-10 inline-flex rounded-sm bg-gold px-10 py-4 text-sm font-medium tracking-wide text-accent-foreground transition-colors hover:bg-ivory hover:text-charcoal"
          >
            Book Now
          </a>
        </motion.div>
      </div>
    </section>
  )
}
