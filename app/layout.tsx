import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'THE GRAND AURELIA — Luxury Boutique Hotel | Where Comfort Meets Elegance',
  description:
    'Where Comfort Meets Elegance. Experience warm hospitality, thoughtfully designed rooms and refined luxury at THE GRAND AURELIA.',
  keywords: [
    'THE GRAND AURELIA',
    'boutique hotel',
    'luxury hotel',
    'hotel booking',
    'premium rooms',
    'hospitality',
  ],
  openGraph: {
    title: 'THE GRAND AURELIA — Luxury Boutique Hotel',
    description:
      'Where Comfort Meets Elegance. Thoughtfully designed rooms and warm hospitality at THE GRAND AURELIA.',
    type: 'website',
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f7f2ea',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-background antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
