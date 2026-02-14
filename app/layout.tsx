import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { GlowCursor } from '@/components/glow-cursor'
import { ScrollProgress } from '@/components/scroll-progress'
import './globals.css'

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter'
});

export const metadata: Metadata = {
  title: 'Softsuite Labs | Future-Ready Education in AI, Robotics & IoT',
  description: 'Empowering students in Grades 6-10 with hands-on learning in AI, Robotics, and IoT. Workshops, bootcamps, and educational kits designed to build tomorrow\'s innovators.',
  keywords: ['AI education', 'robotics for kids', 'IoT learning', 'STEM education', 'coding bootcamp', 'educational technology'],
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
  themeColor: '#0a0a0f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        <ScrollProgress />
        <GlowCursor />
        {children}
        <Analytics />
      </body>
    </html>
  )
}

