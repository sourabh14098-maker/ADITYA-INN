'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Users, BedDouble, Maximize, Wifi, Snowflake, ArrowRight } from 'lucide-react'
import { rooms, type Room } from '@/lib/site-data'
import { SectionHeading } from './section-heading'
import { staggerItem } from './reveal'
import { RoomModal } from './room-modal'

export function Rooms() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)

  return (
    <section id="rooms" className="bg-secondary/30 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Rooms & Suites"
          title="Thoughtfully Designed Spaces"
          subtitle="Thoughtfully designed sanctuaries for a restful stay — each room balancing quiet luxury with genuine comfort."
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
              className="group flex flex-col overflow-hidden rounded-md border border-border/70 bg-card transition-all duration-500 hover:border-gold/40 hover:shadow-[0_24px_50px_-25px_rgba(32,28,23,0.35)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-charcoal/5">
                <img
                  src={room.image || '/placeholder.svg'}
                  alt={`${room.name} at THE GRAND AURELIA`}
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Nightly Rate Badge */}
                <div className="absolute right-4 top-4 rounded-xs bg-ivory/95 px-3 py-1.5 text-right backdrop-blur-xs shadow-xs">
                  <span className="block font-serif text-lg leading-none text-charcoal">
                    ₹{room.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[0.6rem] font-medium tracking-wide text-muted-foreground uppercase">
                    per night
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-serif text-2xl text-foreground">{room.name}</h3>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {room.description}
                </p>

                {/* Key Room Specs */}
                <ul className="mt-6 grid grid-cols-2 gap-y-3 border-t border-b border-border/50 py-4 text-xs font-medium text-foreground/80">
                  <li className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-gold shrink-0" />
                    <span>{room.capacity}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <BedDouble className="h-4 w-4 text-gold shrink-0" />
                    <span>{room.bed}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Maximize className="h-4 w-4 text-gold shrink-0" />
                    <span>{room.size}</span>
                  </li>
                  <li className="flex items-center gap-3.5 text-muted-foreground">
                    <span className="flex items-center gap-1 text-[0.7rem] uppercase tracking-wider text-gold">
                      <Wifi className="h-4 w-4" /> Wi-Fi
                    </span>
                    <span className="flex items-center gap-1 text-[0.7rem] uppercase tracking-wider text-gold">
                      <Snowflake className="h-4 w-4" /> AC
                    </span>
                  </li>
                </ul>

                {/* Actions */}
                <div className="mt-6 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedRoom(room)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider text-foreground uppercase transition-colors hover:text-gold"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </button>

                  <a
                    href="#booking"
                    className="rounded-xs bg-charcoal px-5 py-2.5 text-xs font-medium tracking-[0.12em] text-ivory uppercase transition-colors hover:bg-gold hover:text-accent-foreground"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      {/* Room Details Modal */}
      <RoomModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />
    </section>
  )
}

