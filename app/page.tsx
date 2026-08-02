import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { BookingBar } from '@/components/booking-bar'
import { Introduction } from '@/components/introduction'
import { Rooms } from '@/components/rooms'
import { WhyChoose } from '@/components/why-choose'
import { Amenities } from '@/components/amenities'
import { Experience } from '@/components/experience'
import { Gallery } from '@/components/gallery'
import { Testimonials } from '@/components/testimonials'
import { Location } from '@/components/location'
import { About } from '@/components/about'
import { BookingCTA } from '@/components/booking-cta'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

export default function Page() {
  return (
    <main className="overflow-x-hidden bg-background">
      <Navbar />
      <Hero />
      <BookingBar />
      <Introduction />
      <Rooms />
      <WhyChoose />
      <Amenities />
      <Experience />
      <Gallery />
      <Testimonials />
      <Location />
      <About />
      <BookingCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}

