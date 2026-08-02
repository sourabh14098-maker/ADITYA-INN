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
  title: 'ADITYA INN — Premium Boutique Hotel | Stay. Relax. Feel at Home.',
  description:
    'Experience warm hospitality, thoughtfully designed rooms and a stay made memorable at ADITYA INN, a premium boutique hotel focused on comfort, cleanliness and genuine service.',
  keywords: [
    'ADITYA INN',
    'boutique hotel',
    'luxury hotel',
    'hotel booking',
    'premium rooms',
    'hospitality',
  ],
  openGraph: {
    title: 'ADITYA INN — Premium Boutique Hotel',
    description:
      'Stay. Relax. Feel at Home. Thoughtfully designed rooms and warm hospitality at ADITYA INN.',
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
