import type { Destination } from 'src/data/destinations'

export type ThumbnailSource = Pick<Destination, 'id' | 'name' | 'date' | 'images'>

// Journey.images[0] stores an optional choice. Keep automatic journeys empty
// so they continue to follow the newest linked post with photos.
export function journeyThumbnail(destinations: ThumbnailSource[], preferred?: string | null) {
  if (preferred) {
    const source = destinations.find(d => d.images?.includes(preferred))
    if (source) return { source, url: preferred, custom: true }
  }

  // The destinations API returns posts newest first. Also use this fallback
  // if a chosen photo was deleted or its post moved to another journey.
  const source = destinations.find(d => d.images?.[0])
  return { source, url: source?.images[0] ?? null, custom: false }
}
