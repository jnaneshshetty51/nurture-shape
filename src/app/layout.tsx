import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Poppins } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp'
import StickyBookButton from '@/components/layout/StickyBookButton'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: {
    default: 'Nurture S.H.A.P.E | Skin, Hair & Body Sculpting Clinic, Bangalore',
    template: '%s | Nurture S.H.A.P.E',
  },
  description:
    'Premium aesthetic clinic in Bangalore offering HydraFacial, PRP Therapy, CoolSculpting, Hair Treatments and more. Expert dermatologists. Book your consultation today.',
  keywords: [
    'aesthetic clinic bangalore',
    'skin treatment bangalore',
    'hair treatment bangalore',
    'coolsculpting bangalore',
    'hydrafacial bangalore',
    'PRP therapy bangalore',
    'dermatologist bangalore',
    'body sculpting bangalore',
  ],
  metadataBase: new URL('https://nurtureshape.in'),
  openGraph: {
    title: 'Nurture S.H.A.P.E | Premium Aesthetic Clinic, Bangalore',
    description: 'Advanced skin, hair & body sculpting treatments by certified dermatologists in Bangalore.',
    type: 'website',
    locale: 'en_IN',
  },
}

export const viewport: Viewport = {
  themeColor: '#FFFAF4',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${poppins.variable} scroll-smooth`}
    >
      <body className="font-body bg-ivory text-text-primary antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <StickyBookButton />
      </body>
    </html>
  )
}
