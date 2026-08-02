'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { navLinks } from '@/lib/site-data'
import { Logo } from './logo'

export function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || open

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        solid
          ? 'border-b border-border/60 bg-ivory/95 shadow-xs backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-charcoal/70 via-charcoal/30 to-transparent',
      )}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo light={!solid} />

        {/* Desktop Navigation Links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'group relative text-xs font-medium tracking-[0.15em] uppercase transition-colors',
                    solid
                      ? isActive
                        ? 'text-gold font-semibold'
                        : 'text-foreground/80 hover:text-foreground'
                      : isActive
                        ? 'text-gold font-semibold'
                        : 'text-ivory/85 hover:text-ivory',
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      'absolute -bottom-1 left-0 h-[1.5px] bg-gold transition-all duration-300',
                      isActive ? 'w-full' : 'w-0 group-hover:w-full',
                    )}
                  />
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Desktop CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/booking"
            className="hidden rounded-xs bg-gold px-6 py-2.5 text-xs font-medium tracking-[0.12em] text-accent-foreground uppercase transition-all duration-300 hover:bg-charcoal hover:text-ivory sm:inline-flex"
          >
            Book Your Stay
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center rounded-xs transition-colors lg:hidden',
              solid ? 'text-foreground hover:bg-secondary' : 'text-ivory hover:bg-white/15',
            )}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer with Overlay */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 top-20 z-40 bg-charcoal/60 backdrop-blur-xs lg:hidden"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />

            {/* Slide Down Menu Content */}
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-50 overflow-hidden border-t border-border/60 bg-ivory shadow-xl lg:hidden"
            >
              <ul className="flex flex-col px-6 py-4">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          'block border-b border-border/40 py-3.5 font-serif text-lg transition-colors',
                          isActive ? 'text-gold font-semibold' : 'text-foreground/90 hover:text-gold',
                        )}
                      >
                        {link.label}
                      </Link>
                    </li>
                  )
                })}
                <li className="pt-4 pb-2">
                  <Link
                    href="/booking"
                    onClick={() => setOpen(false)}
                    className="block rounded-xs bg-gold px-5 py-3 text-center text-xs font-medium tracking-[0.15em] text-accent-foreground uppercase shadow-xs transition-colors hover:bg-charcoal hover:text-ivory"
                  >
                    Book Your Stay
                  </Link>
                </li>
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  )
}


