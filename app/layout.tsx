import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const geistMono = Geist_Mono({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'Solid AI - Money Finally Makes Sense',
  description: 'Learn saving, investing, and financial basics with an AI companion that explains it like a friend, not a textbook. Join the waitlist for early access.',
  keywords: ['financial education', 'AI assistant', 'money management', 'investing basics', 'personal finance', 'budgeting'],
  authors: [{ name: 'Solid AI' }],
  creator: 'Solid AI',
  publisher: 'Solid AI',
  metadataBase: new URL('https://solidai.app'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://solidai.app',
    title: 'Solid AI - Money Finally Makes Sense',
    description: 'Learn saving, investing, and financial basics with an AI companion that explains it like a friend, not a textbook.',
    siteName: 'Solid AI',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Solid AI - Your Financial Clarity Companion',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Solid AI - Money Finally Makes Sense',
    description: 'Learn saving, investing, and financial basics with an AI companion that explains it like a friend.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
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
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0a0e1a' },
    { media: '(prefers-color-scheme: light)', color: '#0a0e1a' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen bg-background text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
