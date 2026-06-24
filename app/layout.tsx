import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { OpenStatus } from '@/components/open-status'
import { RESTAURANT } from '@/lib/restaurant'
import { RestaurantJsonLd } from '@/components/restaurant-json-ld'
import { SkipLink } from '@/components/skip-link'
import { FloatingActions } from '@/components/floating-actions'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(RESTAURANT.siteUrl),
  title: {
    default: 'Shahi Dera Restaurant - Authentic Pakistani Cuisine in Lakemba, Sydney',
    template: '%s | Shahi Dera Restaurant',
  },
  description: 'Experience authentic Pakistani flavors at Shahi Dera Restaurant in Lakemba, Sydney. Traditional recipes, premium ingredients, and warm hospitality.',
  applicationName: 'Shahi Dera Restaurant',
  keywords: [
    'Pakistani restaurant',
    'Lakemba restaurant',
    'Sydney Pakistani food',
    'biryani Lakemba',
    'halal restaurant Sydney',
    'Shahi Dera',
    'Canterbury Road restaurant',
    'authentic Pakistani cuisine',
  ],
  authors: [{ name: 'Shahi Dera Restaurant' }],
  creator: 'Shahi Dera Restaurant',
  publisher: 'Shahi Dera Restaurant',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  manifest: '/manifest.webmanifest',
  category: 'restaurant',
  openGraph: {
    title: 'Shahi Dera Restaurant - Authentic Pakistani Cuisine',
    description: 'Authentic Pakistani flavors in Lakemba, Sydney. Traditional recipes, premium ingredients, warm hospitality.',
    url: '/',
    siteName: 'Shahi Dera Restaurant',
    type: 'website',
    locale: 'en_AU',
    images: [
      {
        url: '/background.jpg',
        width: 1200,
        height: 630,
        alt: 'Shahi Dera Restaurant - Authentic Pakistani Cuisine',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shahi Dera Restaurant - Authentic Pakistani Cuisine',
    description: 'Authentic Pakistani flavors in Lakemba, Sydney. Traditional recipes, premium ingredients, warm hospitality.',
    images: ['/background.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport = {
  themeColor: '#00A63E',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>
        <RestaurantJsonLd />
        <SkipLink />
        {children}
        <OpenStatus />
        <FloatingActions />
      </body>
    </html>
  )
}
