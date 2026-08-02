'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.16, delayChildren: 0.35 } },
}
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-black"
    >
      <div className="absolute inset-0">
        {/* Target Clean Wire-Free ADITYA INN Exterior Background */}
        <img
          src="/images/aditya-inn-exterior.jpg"
          alt="HOTEL ADITYA INN building exterior illuminated warmly"
          className="h-full w-full object-cover object-[center_top] sm:object-[center_3%] md:object-[center_8%] lg:object-[center_16%] xl:object-[center_18%]"
          fetchPriority="high"
        />

        {/* 1. Subtle top gradient for navbar legibility & clear rooftop signage */}
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/70 via-black/20 to-transparent pointer-events-none" />

        {/* 2. Gentle localized darkening behind hero text for sharp legibility */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0.15)_55%,transparent_80%)] pointer-events-none" />

        {/* 3. Bottom gradient transition where booking bar overlaps */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none" />

        {/* 4. Subtle edge vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_65%,rgba(0,0,0,0.25)_100%)] pointer-events-none" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 pt-28 sm:pt-32 md:pt-36 lg:pt-40 text-center"
      >
        <motion.p
          variants={item}
          className="text-[0.7rem] font-medium tracking-[0.45em] text-gold-soft uppercase sm:text-xs drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
        >
          Welcome to ADITYA INN
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-6 font-serif text-[2.75rem] leading-[1.05] text-balance text-ivory sm:text-6xl md:text-7xl drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]"
        >
          Stay. Relax.
          <span className="mt-1 block italic text-gold-soft drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]">
            Feel at Home.
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-pretty text-ivory/95 sm:text-base md:text-lg drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]"
        >
          Experience warm hospitality, thoughtfully designed rooms and a stay made
          memorable at ADITYA INN.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row sm:gap-4"
        >
          <a
            href="#booking"
            className="group w-full rounded-xs bg-gold px-8 py-3.5 text-xs font-medium tracking-[0.12em] text-accent-foreground uppercase shadow-[0_18px_40px_-18px_rgba(169,134,92,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-soft hover:shadow-[0_22px_46px_-16px_rgba(169,134,92,0.95)] sm:w-auto"
          >
            Book Your Stay
          </a>
          <Link
            href="/rooms"
            className="w-full rounded-xs border border-ivory/50 px-8 py-3.5 text-xs font-medium tracking-[0.12em] text-ivory uppercase backdrop-blur-xs transition-colors duration-300 hover:border-ivory hover:bg-ivory/15 sm:w-auto"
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
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-ivory/80 transition-colors hover:text-ivory"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[0.6rem] tracking-[0.4em] uppercase drop-shadow-sm">Scroll</span>
          <ChevronDown className="h-5 w-5 text-gold drop-shadow-sm" />
        </motion.span>
      </motion.a>
    </section>
  )
}







