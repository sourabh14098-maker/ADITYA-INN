import { Navbar } from '@/components/navbar'
import { PageHeader } from '@/components/page-header'
import { Location } from '@/components/location'
import { BookingCTA } from '@/components/booking-cta'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

export const metadata = {
  title: 'Contact & Location | ADITYA INN',
  description:
    'Get directions, call our 24/7 front desk, message us on WhatsApp, or find ADITYA INN on Google Maps.',
}

export default function ContactPage() {
  return (
    <main className="overflow-x-hidden bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Reach Out"
        title="Contact & Location"
        subtitle="We look forward to welcoming you. Reach out directly or visit our front desk open 24/7."
        bgImage="/images/hero.png"
      />
      <Location />
      <BookingCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
