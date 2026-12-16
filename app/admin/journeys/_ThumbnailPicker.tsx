'use client'

import { useState } from 'react'
import { Check, Image as ImageIcon } from 'lucide-react'
import type { journeyThumbnail, ThumbnailSource } from 'src/utils/journeyThumbnail'
import { ContentImage } from '../../(site)/_shared'
import { BODY, Btn, C, Chip, DISPLAY, Drawer, Panel } from '../_ui'

export default function ThumbnailPicker({
  destinations,
  thumbnail,
  onChange,
}: {
  destinations: ThumbnailSource[]
  thumbnail: ReturnType<typeof journeyThumbnail>
  onChange: (url: string | null) => void
}) {
  const [open, setOpen] = useState(false)
  const { url, source, custom } = thumbnail

  return (
    <Panel title="Journey Thumbnail" actions={<Chip tone={custom ? 'blue' : 'default'}>{custom ? 'Custom' : 'Automatic'}</Chip>}>
      {url && source ? (
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl sm:h-28 sm:w-28"
            style={{ border: `3px solid ${C.charcoal}`, boxShadow: `0 3px 0 ${C.charcoal}` }}>
            <ContentImage src={url} alt={`Journey thumbnail from ${source.name}`} iconSize={22} />
          </div>
          <div className="min-w-[140px] flex-1" aria-live="polite">
            <div style={{ fontFamily: DISPLAY, color: C.charcoal, fontWeight: 700, fontSize: 16 }}>{source.name}</div>
            <div style={{ fontFamily: BODY, color: C.gray, fontWeight: 700, fontSize: 13 }}>{source.date}</div>
            <p className="mt-1.5 text-sm font-semibold" style={{ fontFamily: BODY, color: C.gray }}>
              {custom ? 'This photo stays on the journey card when you add new posts.'
                : 'Uses the first photo from the newest linked post with photos.'}
            </p>
          </div>
          <div className="flex w-full flex-wrap gap-3 sm:w-auto">
            <Btn size="sm" variant="yellow" icon={<ImageIcon size={16} />} onClick={() => setOpen(true)}>
              Choose photo
            </Btn>
            {custom && <Btn size="sm" variant="white" onClick={() => onChange(null)}>Use automatic</Btn>}
          </div>
        </div>
      ) : (
        <p className="text-sm font-semibold" style={{ fontFamily: BODY, color: C.gray }}>
          Link a destination with photos above to choose a thumbnail. The first photo will be used automatically.
        </p>
      )}

      <Drawer open={open} onClose={() => setOpen(false)} title="Choose a thumbnail" width={620}>
        <div className="flex flex-col gap-6">
          {destinations.filter(d => d.images?.length).map(d => (
            <section key={d.id}>
              <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-x-3">
                <h3 style={{ fontFamily: DISPLAY, fontWeight: 700, color: C.charcoal }}>{d.name}</h3>
                <span className="text-xs font-bold" style={{ fontFamily: BODY, color: C.gray }}>{d.date}</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {d.images.map((photo, index) => {
                  const selected = photo === url
                  const label = `${d.name}, ${d.date}, photo ${index + 1}`
                  return (
                    <button
                      key={index}
                      type="button"
                      aria-label={label}
                      aria-pressed={selected}
                      className="relative aspect-square cursor-pointer overflow-hidden rounded-xl transition-transform hover:-translate-y-0.5 focus-visible:outline-offset-2"
                      style={{ border: `3px solid ${selected ? C.red : C.charcoal}`, background: C.offwhite }}
                      onClick={() => {
                        onChange(photo)
                        setOpen(false)
                      }}
                    >
                      <ContentImage src={photo} alt="" index={index} iconSize={20} />
                      {selected && (
                        <span className="absolute right-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full"
                          style={{ background: C.red, color: '#fff', border: '2px solid #fff' }}>
                          <Check size={14} strokeWidth={4} aria-hidden="true" />
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      </Drawer>
    </Panel>
  )
}
