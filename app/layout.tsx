import type { Metadata, Viewport } from 'next'
import { Bebas_Neue, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const bebasNeue = Bebas_Neue({ 
  weight: '400',
  subsets: ["latin"],
  variable: '--font-heading'
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-sans'
});

export const metadata: Metadata = {
  title: 'Top Shots Saloon | Bar & Grill in Boksburg, Johannesburg',
  description: 'Top Shots Saloon - Boksburg\'s favorite bar and grill. Great food, cold drinks, sports screens, pool tables, and good vibes. Visit us at 686 Flamingo Centre, Trichardt Rd.',
  keywords: ['restaurant in Boksburg', 'bar and grill near me', 'sports bar Johannesburg', 'Top Shots Saloon', 'Boksburg restaurant', 'pub Johannesburg'],
  openGraph: {
    title: 'Top Shots Saloon | Bar & Grill in Boksburg',
    description: 'Great food, cold drinks, sports vibe. Boksburg\'s local grill and hangout spot.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1410',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${bebasNeue.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
