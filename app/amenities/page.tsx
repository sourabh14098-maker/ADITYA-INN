import { Navbar } from '@/components/navbar'
import { PageHeader } from '@/components/page-header'
import { Amenities } from '@/components/amenities'
import { WhyChoose } from '@/components/why-choose'
import { BookingCTA } from '@/components/booking-cta'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

export const metadata = {
  title: 'Amenities & Facilities | THE GRAND AURELIA',
  description:
    'Discover our thoughtful hotel amenities including High-Speed Wi-Fi, Air Conditioning, 24/7 Front Desk, Dining, Secure Parking and Housekeeping.',
}

export default function AmenitiesPage() {
  return (
    <main className="overflow-x-hidden bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Guest Comforts"
        title="Amenities & Facilities"
        subtitle="Refined comforts and dependable essentials, thoughtfully provided for your peace of mind."
        bgImage="/images/gallery-interior.png"
      />
      <Amenities />
      <WhyChoose />
      <BookingCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
