'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarDays, Users, BedDouble, Search, AlertCircle, CheckCircle2 } from 'lucide-react'

export function BookingBar() {
  const today = new Date().toISOString().split('T')[0]
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const [roomsCount, setRoomsCount] = useState('1')
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccessMessage(null)

    // Frontend validation rules
    if (!checkIn) {
      setError('Please select a check-in date.')
      return
    }
    if (!checkOut) {
      setError('Please select a check-out date.')
      return
    }

    const checkInDate = new Date(checkIn)
    const checkOutDate = new Date(checkOut)

    if (checkOutDate <= checkInDate) {
      setError('Check-out date must be after check-in date.')
      return
    }

    const numGuests = parseInt(guests, 10)
    if (isNaN(numGuests) || numGuests < 1) {
      setError('Please select at least 1 guest.')
      return
    }

    const numRooms = parseInt(roomsCount, 10)
    if (isNaN(numRooms) || numRooms < 1) {
      setError('Please select at least 1 room.')
      return
    }

    // Success response — ready for future backend API integration
    setSuccessMessage(
      `Rooms available! Reserved ${numRooms} room(s) for ${numGuests} guest(s) from ${checkIn} to ${checkOut}. Request received.`,
    )
  }

  const fieldClass =
    'peer w-full cursor-pointer bg-transparent text-sm font-medium text-foreground outline-none placeholder:text-muted-foreground focus:ring-0'

  return (
    <section id="booking" className="relative z-20 mx-auto -mt-14 max-w-6xl px-4 sm:-mt-18 sm:px-8">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-md border border-border bg-card p-5 shadow-[0_24px_60px_-25px_rgba(32,28,23,0.4)] sm:p-7"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]">
          <Field icon={<CalendarDays className="h-4 w-4 text-gold" />} label="Check In">
            <input
              type="date"
              min={today}
              value={checkIn}
              onChange={(e) => {
                setCheckIn(e.target.value)
                setError(null)
              }}
              className={fieldClass}
              aria-label="Check In Date"
            />
          </Field>

          <Field icon={<CalendarDays className="h-4 w-4 text-gold" />} label="Check Out">
            <input
              type="date"
              min={checkIn || today}
              value={checkOut}
              onChange={(e) => {
                setCheckOut(e.target.value)
                setError(null)
              }}
              className={fieldClass}
              aria-label="Check Out Date"
            />
          </Field>

          <Field icon={<Users className="h-4 w-4 text-gold" />} label="Guests">
            <select
              value={guests}
              onChange={(e) => {
                setGuests(e.target.value)
                setError(null)
              }}
              className={fieldClass}
              aria-label="Number of Guests"
            >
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
              onChange={(e) => {
                setRoomsCount(e.target.value)
                setError(null)
              }}
              className={fieldClass}
              aria-label="Number of Rooms"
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
            className="inline-flex items-center justify-center gap-2.5 rounded-xs bg-charcoal px-7 py-4 text-xs font-medium tracking-[0.15em] text-ivory uppercase transition-all duration-300 hover:bg-gold hover:text-accent-foreground sm:col-span-2 lg:col-span-1"
          >
            <Search className="h-4 w-4" />
            <span>Check Availability</span>
          </button>
        </div>

        {/* Validation Errors & Status Messages */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-center gap-2 rounded-xs bg-destructive/10 p-3 text-xs font-medium text-destructive"
            role="alert"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </motion.div>
        )}

        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-center gap-2 rounded-xs bg-gold/15 p-3 text-xs font-medium text-charcoal"
            role="status"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
            <span>{successMessage}</span>
          </motion.div>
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
    <label className="flex flex-col gap-1.5 rounded-xs border border-border/80 bg-background/60 px-4 py-3 transition-colors focus-within:border-gold hover:border-border">
      <span className="flex items-center gap-2 text-[0.65rem] font-medium tracking-[0.2em] text-muted-foreground uppercase">
        {icon}
        {label}
      </span>
      {children}
    </label>
  )
}

