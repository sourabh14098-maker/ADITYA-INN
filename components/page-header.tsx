'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

type PageHeaderProps = {
  eyebrow?: string
  title: string
  subtitle?: string
  bgImage?: string
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  bgImage = '/images/hero-lobby.jpg',
}: PageHeaderProps) {
  return (
    <section className="relative flex min-h-[380px] items-center justify-center overflow-hidden bg-charcoal pt-20 pb-16 sm:min-h-[440px]">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0">
        <img
          src={bgImage}
          alt={title}
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/85 via-charcoal/70 to-charcoal/95" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        {/* Breadcrumb Navigation */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 flex items-center justify-center gap-2 text-xs font-medium tracking-[0.2em] text-ivory/70 uppercase"
        >
          <Link href="/" className="transition-colors hover:text-gold">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-gold/70" />
          <span className="text-gold">{title}</span>
        </motion.div>

        {eyebrow && (
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="block text-xs font-medium tracking-[0.4em] text-gold-soft uppercase"
          >
            {eyebrow}
          </motion.span>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-3 font-serif text-3xl font-normal text-balance text-ivory sm:text-5xl md:text-6xl"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-pretty text-ivory/80 sm:text-base"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  )
}
