import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter, Pinyon_Script } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import './enhancements.css'

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif'
})

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-sans'
})

const pinyonScript = Pinyon_Script({
  subsets: ["latin"],
  weight: ['400'],
  variable: '--font-script'
})

export const metadata: Metadata = {
  metadataBase: new URL('https://krevin-pragya-wedding.vercel.app'),
  openGraph: {
    title: 'Krevin & Pragya — Wedding Invitation',
    description: 'Join us as we celebrate our wedding on Saturday, 16 January 2027.',
    url: '/',
    siteName: 'Krevin & Pragya Wedding',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Krevin & Pragya — Wedding Invitation',
    description: 'Join us as we celebrate our wedding on Saturday, 16 January 2027.',
  },
  title: 'KREVIN & PRAGYA Wedding',
  description: 'Join us as we celebrate the wedding of Krevin and Pragya on January 16, 2027.',
  generator: 'v0.app',
  icons: {
    icon: '/images/monogram-kp-icon.png',
    apple: '/images/monogram-kp-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#D4AF37',
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${inter.variable} ${pinyonScript.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
