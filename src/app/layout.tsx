import type { Metadata, Viewport } from 'next'
import { Syne, DM_Sans, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { BRAND } from '@/lib/constants'
import { Cursor3D } from '@/components/ui/Cursor3D'
import { LenisProvider } from '@/components/providers/LenisProvider'

// Initialize fonts
const syne = Syne({
  subsets: ['latin'],
  weight: ['800'],
  variable: '--font-syne',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#6B21A8',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://sculptingdreams3d.com'),
  title: `${BRAND.name} | ${BRAND.tagline}`,
  description: 'Fabricación y modelado 3D de alta gama en Colombia. Impresión de precisión con Bambu Lab P1S.',
  openGraph: {
    title: `${BRAND.name} | ${BRAND.tagline}`,
    description: 'Transformamos tus recuerdos en esculturas únicas con la precisión de Bambu Lab.',
    url: 'https://sculptingdreams3d.com',
    siteName: BRAND.name,
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: `${BRAND.name} preview`,
      },
    ],
    locale: 'es_CO',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${syne.variable} ${dmSans.variable} ${spaceGrotesk.variable}`}>
      <body style={{ cursor: 'none' }}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 bg-deep text-white px-4 py-2 rounded-full ring-2 ring-purple-light"
        >
          Saltar al contenido principal
        </a>
        <Cursor3D />
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  )
}
