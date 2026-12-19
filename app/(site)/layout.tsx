import type { Metadata } from 'next'
import { v2FontVars } from 'lib/v2-fonts'
import { BodyFonts } from './BodyFonts'

const title = 'Joey Hou’s Journal — Exploring America by Train'
const description =
  'Join Joey Hou on train journeys across the United States. Follow the routes on interactive maps and discover photos, stories and local food along the way.'
const schema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.joeyhoujournal.com/#website",
  "name": "Joey Hou’s Journal",
  "alternateName": [
    "小猴同学旅行日记",
    "Joey Hou Journal"
  ],
  "url": "https://www.joeyhoujournal.com/",
  "description": "Join Joey Hou on train journeys across the United States. Follow the routes on interactive maps and discover photos, stories and local food along the way.",
  "inLanguage": [
    "en",
    "zh-CN"
  ],
  "creator": {
    "@type": "Person",
    "@id": "https://joeyhou.org/#person",
    "name": "Joey Hou",
    "alternateName": [
      "Jiangtian Hou",
      "Jiangtian (Joey) Hou",
      "侯江天",
      "小猴同学"
    ],
    "url": "https://joeyhou.org/about/",
    "image": "https://joeyhou.org/assets/joey-profile.png",
    "sameAs": [
      "https://www.linkedin.com/in/joey1m/",
      "https://github.com/joeyhou0804",
      "https://www.instagram.com/joeyhou0804/",
      "https://musescore.com/user/32516638",
      "https://www.youtube.com/channel/UCYglU1CCVqkBqkHBYNGDbzw"
    ]
  },
  "publisher": {
    "@id": "https://joeyhou.org/#person"
  }
}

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
  authors: [{ name: 'Joey Hou', url: 'https://joeyhou.org/about/' }],
  alternates: { canonical: './' },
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {children}
    </div>
  )
}
