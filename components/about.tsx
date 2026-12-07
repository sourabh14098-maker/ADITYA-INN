'use client'

import { Reveal } from './reveal'

export function About() {
  return (
    <section id="about" className="bg-secondary/40 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="overflow-hidden rounded-md">
            <img
              src="/images/about.jpg"
              alt="Warm and welcoming THE GRAND AURELIA reception with fresh flowers"
              className="aspect-[5/4] w-full object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="flex items-center gap-2 text-xs font-medium tracking-[0.35em] text-gold uppercase">
              <span className="h-px w-6 bg-gold" />
              Our Story
            </span>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-balance sm:text-4xl md:text-[2.75rem]">
              Hospitality From the Heart
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                THE GRAND AURELIA began with a simple belief — that true hospitality is felt,
                not advertised. It lives in a spotless room, a genuine smile at the
                front desk, and the quiet confidence that you’re truly cared for.
              </p>
              <p>
                We pour our attention into the things that matter most to our guests:
                comfort, cleanliness and service that feels personal. Whether you’re
                here for a night or a season, our goal is the same — to make you feel
                completely at home.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-8 font-serif text-xl italic text-gold">
              “Every guest leaves as a friend.”
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
