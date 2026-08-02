import { Navbar } from '@/components/navbar'
import { PageHeader } from '@/components/page-header'
import { About } from '@/components/about'
import { Introduction } from '@/components/introduction'
import { Testimonials } from '@/components/testimonials'
import { BookingCTA } from '@/components/booking-cta'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

export const metadata = {
  title: 'About Us | ADITYA INN',
  description:
    'Learn about ADITYA INN — our story, values, and dedication to genuine hospitality and heartfelt care.',
}

export default function AboutPage() {
  return (
    <main className="overflow-x-hidden bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Our Hospitality"
        title="About ADITYA INN"
        subtitle="Built around warm hospitality, thoughtful comfort and genuine care for every guest."
        bgImage="/images/about.png"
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
