/**
 * CENTRAL HOTEL CONFIGURATION
 * ---------------------------------------------------------------------------
 * Edit hotel information here in ONE place. Every component reads from this
 * file, so changing a value below updates the entire website.
 *
 * When the real hotel details are available, simply replace the placeholder
 * values (address, phone, WhatsApp number, email, social links, etc.).
 */

export const hotel = {
  name: 'ADITYA INN',
  /** Short, human-friendly tagline used in the hero + metadata */
  tagline: 'Stay. Relax. Feel at Home.',
  description:
    'A premium boutique hotel built around warm hospitality, thoughtful comfort and genuine care for every guest.',

  // --- Contact -------------------------------------------------------------
  // Placeholder details — replace with the real hotel information.
  address: '12 Rosewood Avenue, Civil Lines, Prayagraj, Uttar Pradesh 211001',
  phone: '+91 98765 43210',
  /** WhatsApp number in international format, digits only (no + or spaces). */
  whatsapp: '919876543210',
  email: 'stay@adityainn.com',

  // --- Stay times (easy to edit) ------------------------------------------
  checkIn: '12:00 PM',
  checkOut: '11:00 AM',

  // --- Map -----------------------------------------------------------------
  // Placeholder search query — replace with the exact hotel name + address.
  // No fake coordinates are used; Google Maps resolves this query on load.
  mapsQuery: 'ADITYA+INN+Civil+Lines+Prayagraj',

  // --- Social links --------------------------------------------------------
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
} as const

/** Build a WhatsApp deep link with an optional pre-filled message. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${hotel.whatsapp}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

/** Build a Google Maps directions link to the hotel. */
export const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${hotel.mapsQuery}`

/** Build an embeddable Google Maps URL for the hotel location. */
export const mapEmbedLink = `https://maps.google.com/maps?q=${hotel.mapsQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`
