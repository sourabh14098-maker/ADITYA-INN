import { Navbar } from '@/components/navbar'
import { PageHeader } from '@/components/page-header'
import { BookingBar } from '@/components/booking-bar'
import { Rooms } from '@/components/rooms'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

export const metadata = {
  title: 'Book Your Stay | THE GRAND AURELIA',
  description:
    'Reserve your room at THE GRAND AURELIA. Select check-in and check-out dates, guest count and room options.',
}

export default function BookingPage() {
  return (
    <main className="overflow-x-hidden bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Reservations"
        title="Book Your Stay"
        subtitle="Experience genuine hospitality and thoughtful comfort. Check availability and select your dates below."
        bgImage="/images/room-deluxe.png"
      />
      <div className="relative z-20 pb-8">
        <BookingBar />
      </div>
      <Rooms />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
