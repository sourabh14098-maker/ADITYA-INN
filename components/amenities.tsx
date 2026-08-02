'use client'

import { motion } from 'framer-motion'
import { amenities } from '@/lib/site-data'
import { SectionHeading } from './section-heading'
import { staggerItem } from './reveal'

export function Amenities() {
  return (
    <section id="amenities" className="bg-secondary/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Amenities"
          title="Everything You Need, Considered"
          subtitle="Refined comforts and dependable essentials, all in one place."
        />

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-3 lg:grid-cols-5"
        >
          {amenities.map((amenity) => (
            <motion.li
              key={amenity.label}
              variants={staggerItem}
              className="group flex flex-col items-center gap-4 bg-card px-4 py-10 text-center transition-colors duration-300 hover:bg-ivory"
            >
              <span className="text-gold transition-transform duration-300 group-hover:-translate-y-1">
                <amenity.icon className="h-7 w-7" strokeWidth={1.25} />
              </span>
              <span className="text-sm font-medium tracking-wide text-foreground/80">
                {amenity.label}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
