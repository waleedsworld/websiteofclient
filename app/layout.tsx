import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shahi Dera Restaurant - Authentic Pakistani Cuisine',
  description: 'Experience authentic Pakistani flavors at Shahi Dera Restaurant in Lakemba, Sydney. Traditional recipes, premium ingredients, and warm hospitality.',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'Shahi Dera Restaurant - Authentic Pakistani Cuisine',
    description: 'Authentic Pakistani flavors in Lakemba, Sydney. Traditional recipes, premium ingredients, warm hospitality.',
    type: 'website',
    locale: 'en_AU',
    images: ['/background.jpg'],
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
      <body>{children}</body>
    </html>
  )
}
