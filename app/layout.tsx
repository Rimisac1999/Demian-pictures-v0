import type { Metadata } from 'next'
import { Oswald, Bebas_Neue, Source_Sans_3 } from 'next/font/google'
import './globals.css'

const oswald = Oswald({ 
  subsets: ['latin'],
  variable: '--font-oswald',
  display: 'swap'
})

const bebasNeue = Bebas_Neue({ 
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap'
})

const sourceSans = Source_Sans_3({ 
  weight: ['300', '400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-source',
  display: 'swap'
})

export const metadata: Metadata = {
  title: 'Demian Pictures - Independent Film Production Company',
  description: 'UK-based independent film production company committed to storytelling that raises self-awareness and collective understanding through raw honesty in character introspection.',
  keywords: 'independent film, film production, UK cinema, Franco-British films, emerging talent, storytelling, character introspection',
  authors: [{ name: 'Demian Pictures Ltd.' }],
  metadataBase: new URL('https://demianpictures.com'),
  openGraph: {
    title: 'Demian Pictures - Independent Film Production Company',
    description: 'UK-based independent film production company committed to storytelling that raises self-awareness and collective understanding.',
    type: 'website',
    locale: 'en_US',
    url: 'https://demianpictures.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Demian Pictures - Independent Film Production Company',
    description: 'UK-based independent film production company committed to storytelling that raises self-awareness and collective understanding.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${oswald.variable} ${bebasNeue.variable} ${sourceSans.variable} font-sans`}>
        {children}

      </body>
    </html>
  )
} 