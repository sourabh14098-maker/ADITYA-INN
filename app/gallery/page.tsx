import { Navbar } from '@/components/navbar'
import { PageHeader } from '@/components/page-header'
import { Gallery } from '@/components/gallery'
import { BookingCTA } from '@/components/booking-cta'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

export const metadata = {
  title: 'Gallery | THE GRAND AURELIA',
  description:
    'Explore photos of THE GRAND AURELIA rooms, interiors, dining and quiet spaces.',
}

export default function GalleryPage() {
  return (
    <main className="overflow-x-hidden bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Visual Tour"
        title="Explore THE GRAND AURELIA"
        subtitle="A glimpse into our rooms, warm interiors, dining spaces and quiet corners."
        bgImage="/images/gallery-dining.png"
      />
      <Gallery />
      <BookingCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
