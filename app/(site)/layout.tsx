import type { Metadata } from 'next'
import { v2FontVars } from 'lib/v2-fonts'
import { BodyFonts } from './BodyFonts'

const title = 'Joey Hou’s Journal - United States | Exploring America'
const description =
  'Follow my train journeys through photographs, personal stories, and local food discoveries along the way.'
const shareImage = {
  url: '/joey-hou-journal-social.png',
  type: 'image/png',
  width: 1200,
  height: 630,
  alt: 'Joey Hou’s Journal – United States, with a star inside a map pin on red',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://www.joeyhoujournal.com'),
  title,
  description,
  openGraph: {
    type: 'website',
    url: './',
    siteName: 'Joey Hou’s Journal',
    title,
    description,
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [shareImage],
  },
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={v2FontVars}>
      <BodyFonts className={v2FontVars} />
      {children}
    </div>
  )
}
