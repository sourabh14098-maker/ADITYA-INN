'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarDays, Users, BedDouble, Search } from 'lucide-react'

export function BookingBar() {
  const today = new Date().toISOString().split('T')[0]
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const [roomsCount, setRoomsCount] = useState('1')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Frontend mock — a real availability API can be wired in here later.
    if (!checkIn || !checkOut) {
      setMessage('Please select your check-in and check-out dates.')
      return
    }
    setMessage(
      `Great news — rooms are available for ${guests} guest(s) in ${roomsCount} room(s). Our team will confirm your booking shortly.`,
    )
  }

  const fieldClass =
    'peer w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground'

  return (
    <section id="booking" className="relative z-20 mx-auto -mt-16 max-w-6xl px-5 sm:-mt-20 sm:px-8">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-md border border-border bg-card p-4 shadow-[0_24px_60px_-30px_rgba(32,28,23,0.45)] sm:p-6"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]">
          <Field icon={<CalendarDays className="h-4 w-4 text-gold" />} label="Check In">
            <input
              type="date"
              min={today}
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className={fieldClass}
            />
          </Field>

          <Field icon={<CalendarDays className="h-4 w-4 text-gold" />} label="Check Out">
            <input
              type="date"
              min={checkIn || today}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className={fieldClass}
            />
          </Field>

          <Field icon={<Users className="h-4 w-4 text-gold" />} label="Guests">
            <select value={guests} onChange={(e) => setGuests(e.target.value)} className={fieldClass}>
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </Field>

          <Field icon={<BedDouble className="h-4 w-4 text-gold" />} label="Rooms">
            <select
              value={roomsCount}
              onChange={(e) => setRoomsCount(e.target.value)}
              className={fieldClass}
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Room' : 'Rooms'}
                </option>
              ))}
            </select>
          </Field>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-charcoal px-6 py-4 text-sm font-medium tracking-wide text-ivory transition-colors hover:bg-gold hover:text-accent-foreground md:col-span-4 lg:col-span-1"
          >
            <Search className="h-4 w-4" />
            Check Availability
          </button>
        </div>

        {message && (
          <p className="mt-4 border-t border-border pt-4 text-sm text-muted-foreground" role="status">
            {message}
          </p>
        )}
      </motion.form>
    </section>
  )
}

function Field({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode
  label: string
  children: React.ReactNode
}) {
  return (
    <label className="flex flex-col gap-1.5 rounded-sm border border-border bg-background/60 px-4 py-3 transition-colors focus-within:border-gold">
      <span className="flex items-center gap-2 text-[0.65rem] font-medium tracking-[0.2em] text-muted-foreground uppercase">
        {icon}
        {label}
      </span>
      {children}
    </label>
  )
}
