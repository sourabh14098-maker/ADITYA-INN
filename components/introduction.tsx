'use client'

import { motion } from 'framer-motion'
import { Reveal } from './reveal'

export function Introduction() {
  return (
    <section id="introduction" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <Reveal>
            <div className="overflow-hidden rounded-md">
              <img
                src="/images/intro-main.png"
                alt="Warm and elegant THE GRAND AURELIA lobby lounge"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -bottom-10 -right-4 hidden w-2/3 max-w-xs overflow-hidden rounded-md border-4 border-ivory shadow-[0_24px_50px_-25px_rgba(32,28,23,0.5)] sm:block lg:-right-10"
          >
            <img
              src="/images/intro-detail.png"
              alt="Cozy reading nook with warm morning light"
              className="aspect-square w-full object-cover"
            />
          </motion.div>
        </div>

        <div>
          <Reveal>
            <span className="flex items-center gap-2 text-xs font-medium tracking-[0.35em] text-gold uppercase">
              <span className="h-px w-6 bg-gold" />
              Welcome to THE GRAND AURELIA
            </span>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-balance sm:text-4xl md:text-[2.75rem]">
              Where Comfort Meets Warm Hospitality
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                Tucked away from the rush yet close to everything that matters, THE GRAND
                AURELIA is a place designed around a single idea — that a hotel should feel
                like a warm welcome, not just a room key.
              </p>
              <p>
                Every corner is considered, from the softness of the linens to the glow
                of the evening light. Our team looks after the details so you can slow
                down, breathe, and simply enjoy your stay.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                { value: '38', label: 'Elegant Rooms' },
                { value: '24/7', label: 'Warm Service' },
                { value: '4.9', label: 'Guest Rating' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-3xl text-gold">{stat.value}</p>
                  <p className="mt-1 text-xs tracking-wide text-muted-foreground uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
