import { Navbar } from '@/components/navbar'
import { PageHeader } from '@/components/page-header'
import { BookingBar } from '@/components/booking-bar'
import { Rooms } from '@/components/rooms'
import { WhyChoose } from '@/components/why-choose'
import { BookingCTA } from '@/components/booking-cta'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

export const metadata = {
  title: 'Rooms & Suites | THE GRAND AURELIA',
  description:
    'Explore our Deluxe Rooms, Premium Rooms and Family Suites. Designed for deep comfort, quiet luxury and rest.',
}

export default function RoomsPage() {
  return (
    <main className="overflow-x-hidden bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Accommodations"
        title="Rooms & Suites"
        subtitle="Thoughtfully designed sanctuaries balancing quiet luxury with warm, genuine comfort."
        bgImage="/images/room-premium.png"
      />
      <div className="relative z-20">
        <BookingBar />
      </div>
      <Rooms />
      <WhyChoose />
      <BookingCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
