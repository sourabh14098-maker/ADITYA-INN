'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])

  return (
    <section ref={ref} className="relative h-[70vh] min-h-[480px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 -top-[12%] h-[124%]">
        <img
          src="/images/experience.png"
          alt="Sunlit luxury hotel interior at golden hour"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-charcoal/60" />

      <div className="relative z-10 mx-auto flex h-full max-w-3xl flex-col items-center justify-center px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-3xl leading-tight text-balance text-ivory sm:text-5xl md:text-6xl"
        >
          More Than a Stay. <span className="italic text-gold-soft">An Experience.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-ivory/80 sm:text-lg"
        >
          Slow mornings with filtered light, quiet evenings wrapped in comfort, and a
          team that remembers your name. At THE GRAND AURELIA, every stay is designed to be
          remembered long after you leave.
        </motion.p>
      </div>
    </section>
  )
}
