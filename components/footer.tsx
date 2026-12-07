import Link from 'next/link'
import { MapPin, Phone, Mail } from 'lucide-react'
import { navLinks, contact } from '@/lib/site-data'
import { hotel, whatsappLink } from '@/lib/hotel-config'

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-4-1L3 21l1.9-5.1a8.5 8.5 0 0 1-1-4A8.38 8.38 0 0 1 12.5 3 8.38 8.38 0 0 1 21 11.5z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.4 0 .8-.3.8-.8v-1c0-.4-.3-.7-.7-.7-.4 0-.8.1-1.1.1-.9 0-2.1-1.2-2.1-2.1 0-.3.1-.7.1-1.1 0-.4-.3-.7-.7-.7h-1c-.5 0-.8.4-.8.8z" />
    </svg>
  )
}

export function Footer() {
  const socials = [
    { icon: InstagramIcon, label: 'Instagram', href: hotel.social.instagram },
    { icon: FacebookIcon, label: 'Facebook', href: hotel.social.facebook },
    { icon: WhatsAppIcon, label: 'WhatsApp', href: whatsappLink('Hello THE GRAND AURELIA! I am visiting from your website.') },
  ]

  return (
    <footer className="bg-charcoal text-ivory/70">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex flex-col leading-none" aria-label="THE GRAND AURELIA — Home">
              <span className="flex items-center gap-2">
                <span className="h-px w-5 bg-gold" />
                <span className="text-[0.58rem] font-medium tracking-[0.42em] text-gold-soft uppercase">
                  The Grand
                </span>
              </span>
              <span className="mt-0.5 font-serif text-2xl tracking-[0.24em] text-ivory">AURELIA</span>
            </Link>
            <p className="mt-5 max-w-xs text-xs leading-relaxed text-ivory/60 sm:text-sm">
              {hotel.description}
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xs border border-ivory/15 text-ivory/70 transition-colors hover:border-gold hover:bg-gold hover:text-accent-foreground"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[0.65rem] font-medium tracking-[0.3em] text-ivory uppercase">Explore</h3>
            <ul className="mt-5 space-y-3 text-xs sm:text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.65rem] font-medium tracking-[0.3em] text-ivory uppercase">Contact</h3>
            <ul className="mt-5 space-y-4 text-xs sm:text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{contact.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a href={`tel:${contact.phone}`} className="transition-colors hover:text-gold">
                  {contact.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${contact.email}`} className="transition-colors hover:text-gold">
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[0.65rem] font-medium tracking-[0.3em] text-ivory uppercase">Visit Us</h3>
            <ul className="mt-5 space-y-3 text-xs sm:text-sm">
              <li>Check-in — {contact.checkIn}</li>
              <li>Check-out — {contact.checkOut}</li>
              <li>Front desk open 24/7</li>
            </ul>
            <Link
              href="/booking"
              className="mt-6 inline-flex rounded-xs bg-gold px-6 py-3 text-xs font-medium tracking-[0.12em] text-accent-foreground uppercase transition-colors hover:bg-ivory hover:text-charcoal"
            >
              Book Your Stay
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {hotel.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-gold">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-gold">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}


