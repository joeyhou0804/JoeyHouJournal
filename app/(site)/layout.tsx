import type { Metadata } from 'next'
import { v2FontVars } from 'lib/v2-fonts'
import { BodyFonts } from './BodyFonts'

export const metadata: Metadata = {
  title: 'Joey Hou’s Journal - United States | Exploring America',
  description:
    'Follow my train journeys through photographs, personal stories, and local food discoveries along the way.',
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={v2FontVars}>
      <BodyFonts className={v2FontVars} />
      {children}
    </div>
  )
}
