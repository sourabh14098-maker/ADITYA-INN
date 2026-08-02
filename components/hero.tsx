'use client'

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
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src="/images/hero.png"
          alt="ADITYA INN exterior glowing warmly at dusk"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        {/* Layered overlay: darker at the edges for legibility, warm in the middle */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/75 via-charcoal/40 to-charcoal/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(32,28,23,0.55)_100%)]" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 pt-20 text-center"
      >
        <motion.p
          variants={item}
          className="text-[0.7rem] font-medium tracking-[0.5em] text-gold-soft uppercase sm:text-xs"
        >
          Welcome to ADITYA INN
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-7 font-serif text-[2.75rem] leading-[1.05] text-balance text-ivory sm:text-6xl md:text-7xl"
        >
          Stay. Relax.
          <span className="mt-1 block italic text-gold-soft">Feel at Home.</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-7 max-w-lg text-base leading-relaxed text-pretty text-ivory/80 sm:text-lg"
        >
          Experience warm hospitality, thoughtfully designed rooms and a stay made
          memorable at ADITYA INN.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-11 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row sm:gap-4"
        >
          <a
            href="#booking"
            className="group w-full rounded-sm bg-gold px-8 py-4 text-sm font-medium tracking-[0.08em] text-accent-foreground shadow-[0_18px_40px_-18px_rgba(169,134,92,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-soft hover:shadow-[0_22px_46px_-16px_rgba(169,134,92,0.95)] sm:w-auto"
          >
            Book Your Stay
          </a>
          <a
            href="#rooms"
            className="w-full rounded-sm border border-ivory/45 px-8 py-4 text-sm font-medium tracking-[0.08em] text-ivory backdrop-blur-sm transition-colors duration-300 hover:border-ivory hover:bg-ivory/10 sm:w-auto"
          >
            Explore Rooms
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#introduction"
        aria-label="Scroll to explore"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-ivory/70 transition-colors hover:text-ivory"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[0.6rem] tracking-[0.4em] uppercase">Scroll</span>
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </motion.a>
    </section>
  )
}
