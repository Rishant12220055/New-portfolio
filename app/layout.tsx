import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Rishant Vikramaditya - Full Stack Developer',
  description: 'Portfolio of Rishant Vikramaditya - Full Stack Developer specializing in React, Node.js, and AI/ML',
  keywords: 'Rishant Vikramaditya, Full Stack Developer, React, Node.js, AI, ML, Portfolio',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
