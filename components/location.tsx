'use client'

import { MapPin, Phone, Mail, LogIn, LogOut, Navigation } from 'lucide-react'
import { contact } from '@/lib/site-data'
import { Reveal } from './reveal'

export function Location() {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${contact.mapsQuery}`
  const embedUrl = `https://maps.google.com/maps?q=${contact.mapsQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`

  const details = [
    { icon: MapPin, label: 'Address', value: contact.address },
    { icon: Phone, label: 'Phone', value: contact.phone },
    { icon: Mail, label: 'Email', value: contact.email },
    { icon: LogIn, label: 'Check-in', value: `From ${contact.checkIn}` },
    { icon: LogOut, label: 'Check-out', value: `Until ${contact.checkOut}` },
  ]

  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <span className="flex items-center gap-2 text-xs font-medium tracking-[0.35em] text-gold uppercase">
              <span className="h-px w-6 bg-gold" />
              Find Us
            </span>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-balance sm:text-4xl md:text-[2.75rem]">
              Come Stay With Us
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              We’d love to welcome you. Reach out or drop by — our front desk is open
              around the clock.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-6">
              {details.map((d) => (
                <li key={d.label} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-border text-gold">
                    <d.icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
                      {d.label}
                    </p>
                    <p className="mt-1 text-base text-foreground/90">{d.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 rounded-sm bg-charcoal px-7 py-3.5 text-sm font-medium tracking-wide text-ivory transition-colors hover:bg-gold hover:text-accent-foreground"
            >
              <Navigation className="h-4 w-4" />
              Get Directions
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="min-h-[360px]">
          <div className="h-full overflow-hidden rounded-md border border-border">
            <iframe
              title="ADITYA INN location map"
              src={embedUrl}
              className="h-full min-h-[360px] w-full grayscale-[0.3]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
