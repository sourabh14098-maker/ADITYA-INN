import type { LucideIcon } from 'lucide-react'
import {
  Wifi,
  Snowflake,
  ConciergeBell,
  Car,
  Sparkles,
  Clock,
  UtensilsCrossed,
  Droplets,
  BatteryCharging,
  ShieldCheck,
  BedDouble,
  MapPin,
  Coffee,
} from 'lucide-react'
import { hotel } from './hotel-config'

/**
 * ROOM DATA
 * ---------------------------------------------------------------------------
 * Room names, prices, images and amenities live here so they can be replaced
 * without touching component code. Prices are placeholders in INR — update
 * the `price` values with real rates when available.
 */
export type Room = {
  id: string
  name: string
  description: string
  /** Longer description shown inside the room detail view. */
  longDescription: string
  capacity: string
  bed: string
  size: string
  /** Placeholder nightly rate in INR — easy to replace later. */
  price: number
  image: string
  /** Images shown in the room detail gallery. */
  gallery: string[]
  /** Feature list shown as chips in the room detail view. */
  amenities: string[]
}

export const rooms: Room[] = [
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    description:
      'A serene retreat with warm textures, crisp linens and thoughtful lighting for a restful stay.',
    longDescription:
      'Our Deluxe Room is a calm, uncluttered space designed for deep rest. Warm wood tones, layered lighting and premium bedding come together to make even a short stay feel restorative. Ideal for solo travellers and couples seeking quiet comfort.',
    capacity: '2 Guests',
    bed: 'King Bed',
    size: '32 m²',
    price: 4500,
    image: '/images/room-deluxe.png',
    gallery: ['/images/room-deluxe.png', '/images/gallery-bath.png', '/images/intro-detail.png'],
    amenities: [
      'Free High-Speed Wi-Fi',
      'Air Conditioning',
      'Smart TV',
      'Rain Shower',
      'Work Desk',
      'Daily Housekeeping',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Room',
    description:
      'Spacious and refined, with a dedicated lounge area and floor-to-ceiling light for slow mornings.',
    longDescription:
      'The Premium Room adds space to breathe — a dedicated lounge corner, generous natural light and elevated finishes throughout. A considered choice for guests who like a little more room to unwind after a full day.',
    capacity: '2 Guests',
    bed: 'King Bed',
    size: '46 m²',
    price: 6500,
    image: '/images/room-premium.png',
    gallery: ['/images/room-premium.png', '/images/gallery-interior.png', '/images/gallery-bath.png'],
    amenities: [
      'Free High-Speed Wi-Fi',
      'Air Conditioning',
      'Lounge Area',
      'Smart TV',
      'Rain Shower',
      'Mini Bar',
      'Daily Housekeeping',
      'Room Service',
    ],
  },
  {
    id: 'family',
    name: 'Family Suite',
    description:
      'Generous space designed for togetherness, with two elegant beds and a warm, welcoming layout.',
    longDescription:
      'Our Family Suite is made for togetherness — two elegant beds, a warm open layout and space for everyone to relax. Thoughtful touches keep both parents and little ones comfortable throughout the stay.',
    capacity: '4 Guests',
    bed: '2 Queen Beds',
    size: '58 m²',
    price: 8900,
    image: '/images/room-family.png',
    gallery: ['/images/room-family.png', '/images/gallery-experience.png', '/images/gallery-interior.png'],
    amenities: [
      'Free High-Speed Wi-Fi',
      'Air Conditioning',
      'Two Queen Beds',
      'Seating Area',
      'Smart TV',
      'Rain Shower',
      'Room Service',
      'Daily Housekeeping',
    ],
  },
]

export type Reason = { icon: LucideIcon; title: string; description: string }

export const reasons: Reason[] = [
  {
    icon: BedDouble,
    title: 'Comfortable Rooms',
    description: 'Thoughtfully designed spaces with premium bedding for deep, restful sleep.',
  },
  {
    icon: MapPin,
    title: 'Prime Location',
    description: 'Perfectly placed near the city’s best dining, shopping and landmarks.',
  },
  {
    icon: Wifi,
    title: 'Free High-Speed Wi-Fi',
    description: 'Stay effortlessly connected throughout your stay, in every corner.',
  },
  {
    icon: Clock,
    title: '24/7 Front Desk',
    description: 'A warm, attentive team ready to assist you at any hour of the day.',
  },
  {
    icon: ConciergeBell,
    title: 'Room Service',
    description: 'Freshly prepared meals and thoughtful service delivered to your door.',
  },
  {
    icon: Car,
    title: 'Secure Parking',
    description: 'Safe, monitored on-site parking for complete peace of mind.',
  },
]

export type Amenity = { icon: LucideIcon; label: string }

/** Amenity labels aligned to the hotel's advertised facilities. */
export const amenities: Amenity[] = [
  { icon: Wifi, label: 'High-Speed Wi-Fi' },
  { icon: Snowflake, label: 'Air Conditioning' },
  { icon: ConciergeBell, label: 'Room Service' },
  { icon: Car, label: 'Secure Parking' },
  { icon: Sparkles, label: 'Daily Housekeeping' },
  { icon: Clock, label: '24/7 Front Desk' },
  { icon: UtensilsCrossed, label: 'Dining' },
  { icon: Droplets, label: 'Hot Water' },
  { icon: BatteryCharging, label: 'Power Backup' },
  { icon: ShieldCheck, label: 'Security' },
]

export type GalleryImage = {
  src: string
  category: string
  alt: string
  span?: 'tall' | 'wide'
}

/** Gallery categories used for filtering. "All" is handled in the component. */
export const galleryCategories = ['All', 'Rooms', 'Interiors', 'Dining', 'Exterior'] as const

export const galleryImages: GalleryImage[] = [
  { src: '/images/room-premium.png', category: 'Rooms', alt: 'Premium room with king bed', span: 'tall' },
  { src: '/images/gallery-dining.png', category: 'Dining', alt: 'Elegant hotel restaurant' },
  { src: '/images/gallery-interior.png', category: 'Interiors', alt: 'Warm hotel lounge interior' },
  { src: '/images/hero-lobby.jpg', category: 'Interiors', alt: 'Grand hotel lobby lounge', span: 'wide' },
  { src: '/images/gallery-bath.png', category: 'Interiors', alt: 'Luxury hotel bathroom' },
  { src: '/images/gallery-experience.png', category: 'Dining', alt: 'Breakfast in bed' },
  { src: '/images/room-deluxe.png', category: 'Rooms', alt: 'Deluxe room interior', span: 'tall' },
  { src: '/images/gallery-pool.png', category: 'Exterior', alt: 'Outdoor pool at golden hour', span: 'wide' },
]

export type Testimonial = {
  name: string
  location: string
  rating: number
  review: string
}

export const testimonials: Testimonial[] = [
  {
    name: 'Ananya Sharma',
    location: 'Mumbai, India',
    rating: 5,
    review:
      'From the moment we arrived, the warmth of the staff made us feel at home. The room was immaculate and the bed was heavenly. Easily the most restful stay we’ve had in years.',
  },
  {
    name: 'Rahul Verma',
    location: 'Bengaluru, India',
    rating: 5,
    review:
      'THE GRAND AURELIA strikes the perfect balance between elegance and comfort. Every detail felt considered, and the service was genuinely heartfelt. We’ll be back.',
  },
  {
    name: 'Meera Iyer',
    location: 'Chennai, India',
    rating: 5,
    review:
      'A quiet, beautiful escape in the middle of the city. The design is stunning without ever feeling cold. The breakfast and room service were exceptional.',
  },
  {
    name: 'David Fernandes',
    location: 'Goa, India',
    rating: 4,
    review:
      'Spotless rooms, thoughtful amenities and a team that anticipates your needs. It felt less like a hotel and more like being welcomed by old friends.',
  },
]

/** Contact details are sourced from the central hotel config. */
export const contact = {
  address: hotel.address,
  phone: hotel.phone,
  email: hotel.email,
  checkIn: hotel.checkIn,
  checkOut: hotel.checkOut,
  mapsQuery: hotel.mapsQuery,
}

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Rooms', href: '/rooms' },
  { label: 'Amenities', href: '/amenities' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]


export const experienceIcon = Coffee
