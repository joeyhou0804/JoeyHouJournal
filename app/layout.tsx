import './globals.css'
import { Providers } from './providers'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Joey Hou’s Journal - United States | Exploring America',
  description:
    'Follow my train journeys through photographs, personal stories, and local food discoveries along the way.',
  icons: {
    icon: [
      { url: '/favicon.png?v=2', type: 'image/png', sizes: '256x256' },
      { url: '/favicon.svg?v=2', type: 'image/svg+xml', sizes: 'any' },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}

