'use client'

import { MapPin, Phone, Mail, LogIn, LogOut, Navigation, MessageCircle } from 'lucide-react'
import { contact } from '@/lib/site-data'
import { hotel, whatsappLink } from '@/lib/hotel-config'
import { Reveal } from './reveal'

export function Location() {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${contact.mapsQuery}`
  const embedUrl = `https://maps.google.com/maps?q=${contact.mapsQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`
  const waUrl = whatsappLink('Hello THE GRAND AURELIA! I would like to inquire about room availability.')

  const details = [
    { icon: MapPin, label: 'Address', value: contact.address, href: undefined },
    { icon: Phone, label: 'Phone', value: contact.phone, href: `tel:${contact.phone}` },
    { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { icon: LogIn, label: 'Check-in', value: `From ${contact.checkIn}`, href: undefined },
    { icon: LogOut, label: 'Check-out', value: `Until ${contact.checkOut}`, href: undefined },
  ]

  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
        <div>
          <Reveal>
            <span className="flex items-center gap-2 text-xs font-medium tracking-[0.35em] text-gold uppercase">
              <span className="h-px w-6 bg-gold" />
              Find Us
            </span>
            <h2 className="mt-5 font-serif text-3xl leading-tight text-balance sm:text-4xl md:text-[2.75rem]">
              Come Stay With Us
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              We’d love to welcome you. Reach out or drop by — our front desk team is open
              around the clock to assist you with inquiries and bookings.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-8 space-y-5">
              {details.map((d) => (
                <li key={d.label} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xs border border-border/80 text-gold bg-secondary/30">
                    <d.icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-[0.65rem] font-medium tracking-[0.2em] text-muted-foreground uppercase">
                      {d.label}
                    </p>
                    {d.href ? (
                      <a
                        href={d.href}
                        className="mt-0.5 text-sm font-medium text-foreground transition-colors hover:text-gold sm:text-base"
                      >
                        {d.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm font-medium text-foreground/90 sm:text-base">{d.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Quick Action Buttons */}
          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xs bg-charcoal px-6 py-3 text-xs font-medium tracking-[0.12em] text-ivory uppercase transition-colors hover:bg-gold hover:text-accent-foreground"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Directions</span>
              </a>

              <a
                href={`tel:${contact.phone}`}
                className="inline-flex items-center gap-2 rounded-xs border border-charcoal/30 bg-transparent px-5 py-3 text-xs font-medium tracking-[0.12em] text-charcoal uppercase transition-colors hover:bg-charcoal hover:text-ivory"
              >
                <Phone className="h-4 w-4 text-gold" />
                <span>Call Hotel</span>
              </a>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xs border border-gold/40 bg-gold/10 px-5 py-3 text-xs font-medium tracking-[0.12em] text-charcoal uppercase transition-colors hover:bg-gold hover:text-accent-foreground"
              >
                <MessageCircle className="h-4 w-4 text-gold" />
                <span>WhatsApp</span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Embedded Google Maps View */}
        <Reveal delay={0.15} className="h-full min-h-[380px]">
          <div className="h-full min-h-[380px] overflow-hidden rounded-md border border-border/80 shadow-md">
            <iframe
              title={`THE GRAND AURELIA location map at ${hotel.address}`}
              src={embedUrl}
              className="h-full min-h-[380px] w-full grayscale-[0.25]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

