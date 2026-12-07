'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { hotel } from '@/lib/hotel-config'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.16, delayChildren: 0.25 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-charcoal"
    >
      {/* Grand Hotel Lobby Background */}
      <div className="absolute inset-0">
        <motion.img
          src="/images/hero-lobby.jpg"
          alt={`${hotel.name} luxury grand hotel lobby interior`}
          initial={{ scale: 1.04, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover object-center will-change-transform"
          fetchPriority="high"
        />

        {/* 1. Subtle top gradient for navbar legibility */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-charcoal/75 via-charcoal/30 to-transparent" />

        {/* 2. Balanced warm charcoal radial scrim behind centered typography */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_center,rgba(32,28,23,0.62)_0%,rgba(32,28,23,0.34)_58%,rgba(32,28,23,0.14)_100%)]" />

        {/* 3. Smooth bottom gradient transition where booking bar overlaps */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-transparent" />
      </div>

      {/* Centered Editorial Hero Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 pt-28 pb-28 text-center sm:pt-32 sm:pb-32 md:pt-36"
      >
        <motion.div variants={item} className="flex items-center gap-3">
          <span className="h-px w-6 bg-gold-soft/80 sm:w-8" />
          <p className="text-[0.7rem] font-medium tracking-[0.42em] text-gold-soft uppercase drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)] sm:text-xs">
            Welcome to {hotel.name}
          </p>
          <span className="h-px w-6 bg-gold-soft/80 sm:w-8" />
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-6 font-serif text-[2.65rem] leading-[1.06] text-balance text-ivory drop-shadow-[0_4px_16px_rgba(0,0,0,0.75)] sm:text-6xl md:text-7xl"
        >
          Where Comfort
          <span className="mt-1.5 block italic text-gold-soft drop-shadow-[0_4px_14px_rgba(0,0,0,0.75)]">
            Meets Elegance
          </span>
        </motion.h1>

        <motion.div
          variants={item}
          className="mt-6 h-px w-16 bg-gradient-to-r from-transparent via-gold-soft to-transparent"
          aria-hidden="true"
        />

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-pretty text-ivory/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] sm:text-base md:text-lg"
        >
          Experience timeless architecture, refined suites and heartfelt hospitality
          curated for effortless, memorable stays at {hotel.name}.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row sm:gap-4"
        >
          <a
            href="#booking"
            className="group w-full rounded-xs bg-gold px-8 py-3.5 text-xs font-medium tracking-[0.14em] text-accent-foreground uppercase shadow-[0_18px_40px_-18px_rgba(169,134,92,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-soft hover:shadow-[0_22px_46px_-16px_rgba(169,134,92,0.95)] sm:w-auto"
          >
            Book Your Stay
          </a>
          <Link
            href="/rooms"
            className="w-full rounded-xs border border-ivory/55 bg-charcoal/25 px-8 py-3.5 text-xs font-medium tracking-[0.14em] text-ivory uppercase backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-ivory hover:bg-ivory/15 sm:w-auto"
          >
            Explore Rooms
          </Link>
        </motion.div>
      </motion.div>

      <motion.a
        href="#booking"
        aria-label="Scroll to availability"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-20 left-1/2 z-10 -translate-x-1/2 text-ivory/80 transition-colors hover:text-ivory sm:bottom-24"
      >
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1.5"
        >
          <span className="text-[0.6rem] tracking-[0.4em] uppercase drop-shadow-sm">Scroll</span>
          <ChevronDown className="h-4 w-4 text-gold-soft drop-shadow-sm" />
        </motion.span>
      </motion.a>
    </section>
  )
}

