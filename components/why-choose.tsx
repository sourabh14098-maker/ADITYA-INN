'use client'

import { motion } from 'framer-motion'
import { reasons } from '@/lib/site-data'
import { SectionHeading } from './section-heading'
import { staggerItem } from './reveal'

export function WhyChoose() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        eyebrow="Why THE GRAND AURELIA"
        title="A Stay Built Around You"
        subtitle="Every detail is designed to make your time with us effortless, comfortable and genuinely warm."
      />

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
      >
        {reasons.map((reason) => (
          <motion.div key={reason.title} variants={staggerItem} className="group flex gap-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-border text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-accent-foreground">
              <reason.icon className="h-5 w-5" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="font-serif text-xl text-foreground">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {reason.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
