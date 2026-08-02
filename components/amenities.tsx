'use client'

import { motion } from 'framer-motion'
import { amenities } from '@/lib/site-data'
import { SectionHeading } from './section-heading'
import { staggerItem } from './reveal'

export function Amenities() {
  return (
    <section id="amenities" className="bg-secondary/30 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Amenities"
          title="Everything You Need, Considered"
          subtitle="Refined comforts and dependable essentials, thoughtfully provided for your complete peace of mind."
        />

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border/70 bg-border/60 sm:grid-cols-3 lg:grid-cols-5"
        >
          {amenities.map((amenity) => (
            <motion.li
              key={amenity.label}
              variants={staggerItem}
              className="group flex flex-col items-center gap-3.5 bg-card px-4 py-9 text-center transition-colors duration-300 hover:bg-ivory"
            >
              <span className="text-gold transition-transform duration-300 group-hover:-translate-y-1">
                <amenity.icon className="h-6 w-6" strokeWidth={1.3} />
              </span>
              <span className="text-xs font-medium tracking-wide text-foreground/85">
                {amenity.label}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

