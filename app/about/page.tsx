import { Navbar } from '@/components/navbar'
import { PageHeader } from '@/components/page-header'
import { About } from '@/components/about'
import { Introduction } from '@/components/introduction'
import { Testimonials } from '@/components/testimonials'
import { BookingCTA } from '@/components/booking-cta'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

export const metadata = {
  title: 'About Us | THE GRAND AURELIA',
  description:
    'Learn about THE GRAND AURELIA — our story, values, and dedication to refined hospitality and heartfelt care.',
}

export default function AboutPage() {
  return (
    <main className="overflow-x-hidden bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Our Hospitality"
        title="About THE GRAND AURELIA"
        subtitle="Built around warm hospitality, thoughtful comfort and genuine care for every guest."
        bgImage="/images/about.jpg"
      />
      <About />
      <Introduction />
      <Testimonials />
      <BookingCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
