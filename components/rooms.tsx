'use client'

import { motion } from 'framer-motion'
import { Users, BedDouble, Maximize, Wifi, Snowflake, ArrowRight } from 'lucide-react'
import { rooms } from '@/lib/site-data'
import { SectionHeading } from './section-heading'
import { staggerItem } from './reveal'

export function Rooms() {
  return (
    <section id="rooms" className="bg-secondary/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Rooms & Suites"
          title="Thoughtfully Designed Spaces"
          subtitle="Thoughtfully designed spaces for a restful stay — each room balancing quiet luxury with genuine comfort."
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
          className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {rooms.map((room) => (
            <motion.article
              key={room.id}
              variants={staggerItem}
              className="group flex flex-col overflow-hidden rounded-md border border-border bg-card transition-shadow duration-500 hover:shadow-[0_30px_60px_-35px_rgba(32,28,23,0.55)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={room.image || '/placeholder.svg'}
                  alt={`${room.name} at ADITYA INN`}
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute right-4 top-4 rounded-sm bg-ivory/95 px-3 py-1.5 text-right">
                  <span className="block font-serif text-lg leading-none text-charcoal">
                    ₹{room.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[0.6rem] tracking-wide text-muted-foreground uppercase">
                    per night
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-2xl text-foreground">{room.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {room.description}
                </p>

                <ul className="mt-5 grid grid-cols-2 gap-y-3 text-sm text-foreground/80">
                  <li className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-gold" /> {room.capacity}
                  </li>
                  <li className="flex items-center gap-2">
                    <BedDouble className="h-4 w-4 text-gold" /> {room.bed}
                  </li>
                  <li className="flex items-center gap-2">
                    <Maximize className="h-4 w-4 text-gold" /> {room.size}
                  </li>
                  <li className="flex items-center gap-3 text-muted-foreground">
                    <Wifi className="h-4 w-4 text-gold" />
                    <Snowflake className="h-4 w-4 text-gold" />
                  </li>
                </ul>

                <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <a
                    href="#gallery"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-gold"
                  >
                    View Details
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                  <a
                    href="#booking"
                    className="ml-auto rounded-sm bg-charcoal px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-gold hover:text-accent-foreground"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
