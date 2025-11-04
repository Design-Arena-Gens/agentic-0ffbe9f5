import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Green Haven Plant Nursery',
  description: 'Premium plants for your home and garden',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
