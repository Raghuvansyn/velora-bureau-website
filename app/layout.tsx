import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, DM_Mono } from 'next/font/google'
import './globals.css'
import LayoutClient from './layout-client'

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['300', '400', '700'],
})

const dmMono = DM_Mono({
  variable: '--font-dm-mono',
  subsets: ['latin'],
  weight: ['400'],
})

export const metadata: Metadata = {
  title: 'Velora Bureau',
  description: 'Luxury creative strategy. Cloud-scale execution.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: [{ color: '#FAFAF7' }],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmMono.variable}`}
      style={{ backgroundColor: '#FAFAF7', color: '#1B1B1B' }}
    >
      <body className="font-sans antialiased" style={{ backgroundColor: '#FAFAF7', color: '#1B1B1B' }}>
        <LayoutClient />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
