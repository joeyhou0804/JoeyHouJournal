'use client'

import { useLayoutEffect, useState } from 'react'
import L from 'leaflet'
import { useTranslation } from 'src/hooks/useTranslation'
import { ArrowSvg, DISPLAY } from '../_shared'

const lower48 = L.latLngBounds([24.4, -124.8], [49.4, -66.9])

// Frame the main land masses on the state maps. On pin maps, zoom to
// the actual stops instead (e.g. Oahu, not the entire Hawaiian chain).
const regions = [
  { name: 'Alaska', bounds: L.latLngBounds([54.5, -168], [71.4, -130]) },
  { name: 'Hawaii', bounds: L.latLngBounds([18.9, -159.8], [22.3, -154.8]) },
  { name: 'Puerto Rico', bounds: L.latLngBounds([17.9, -67.3], [18.6, -65.2]) },
]

type Pin = { state?: string; marker: L.Marker }
type Target = { name: string; bounds: L.LatLngBounds; markers?: L.Marker[] }

export function createOverview(map: L.Map, pins?: Pin[]) {
  const targets: Target[] = pins ? regions.flatMap(({ name }) => {
    const markers = pins.filter(pin => pin.state === name).map(pin => pin.marker)
    if (!markers.length) return []
    const bounds = L.latLngBounds(markers.map(marker => marker.getLatLng()))
    return [{ name, markers, bounds }]
  }) : regions

  let center: L.LatLng
  let zoom: number
  function reset() {
    // Leave room for pin heads and for the edges cropped by the board tilt.
    const { x: width, y: height } = map.getSize()
    const paddingX = Math.min(44, width * 0.04)
    const paddingY = width < 1040 ? 74 : 48
    // In a short, wide frame, offset the mainland below the zoom controls.
    const offset = height < 500 ? Math.min(22, Math.max(0, (width - 420) / 4)) : 0
    map.fitBounds(lower48, {
      paddingTopLeft: [paddingX, paddingY + offset],
      paddingBottomRight: [paddingX, paddingY - offset],
      animate: false,
    })
    center = map.getCenter()
    zoom = map.getZoom()
  }

  reset()
  // Leaflet rounds the pixel origin when resizing the container.
  const atHome = () => map.getZoom() === zoom &&
    map.latLngToContainerPoint(center).distanceTo(map.getSize().divideBy(2)) < 2

  map.on('resize', () => {
    if (atHome()) reset()
  })
  return { map, targets, atHome, reset }
}

export type Overview = ReturnType<typeof createOverview>

function updatePointers({ map, targets, atHome }: Overview) {
  const size = map.getSize()
  const center = size.divideBy(2)
  // Account for the board tilt and the width of a pin at the clipped edge.
  const inset = size.multiplyBy(0.04).add([8, 8])
  const visible = L.latLngBounds(map.containerPointToLatLng(inset), map.containerPointToLatLng(size.subtract(inset)))
  const items = targets.flatMap(({ name, markers, bounds }) => {
    const inView = markers
      ? markers.some(marker => visible.contains(marker.getLatLng()))
      : visible.overlaps(bounds)
    // Avoid leaving a sliver of a clipped marker beside its pointer.
    markers?.forEach(marker => {
      const el = marker.getElement()
      if (el) el.style.visibility = inView ? '' : 'hidden'
    })
    if (inView) return []

    const { x, y } = map.latLngToContainerPoint(bounds.getCenter()).subtract(center)
    const angle = Math.atan2(y, x)
    const top = center.y * (1 + Math.sin(angle))
    return [{ name, bounds, right: x > 0, top, angle, besideZoom: false }]
  })

  // On smaller maps keep the mainland clear by using the space beside
  // the zoom buttons and above the legend.
  if (atHome()) {
    for (const item of items) {
      item.besideZoom = item.name === 'Alaska' && size.x < 1040
      if (item.name === 'Alaska') item.top = item.besideZoom ? 29 : 110
      else item.top = size.y - (item.right && size.x >= 350 && size.x < 1040 ? 38 : 108)
    }
    return items
  }

  // Keep labels clear of the zoom controls, count badge, legend, and one
  // another, even when all three regions are on the same side of the map.
  for (const right of [false, true]) {
    const side = items.filter(item => item.right === right).sort((a, b) => a.top - b.top)
    let min = right ? 98 : 110
    const max = size.y - (right && size.x >= 350 ? 38 : 108)
    side.forEach((item, index) => {
      item.top = Math.max(min, Math.min(item.top, max - (side.length - index - 1) * 48))
      min = item.top + 48
    })
  }
  return items
}

export default function OverviewControls({ overview }: { overview: Overview }) {
  const { locale, tr } = useTranslation()
  const { map, atHome, reset } = overview
  const [pointers, setPointers] = useState<ReturnType<typeof updatePointers>>([])

  useLayoutEffect(() => {
    const refresh = () => setPointers(updatePointers(overview))
    refresh()
    map.on('move resize', refresh)
    return () => { map.off('move resize', refresh) }
  }, [overview, map])

  return (
    <div className="v3-overview" style={{ fontFamily: DISPLAY }}>
      {!atHome() && (
        <button type="button" className="v3-reset" onClick={reset}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 9V4h5m8 0h5v5m0 6v5h-5M8 20H3v-5" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="12" cy="12" r="3" fill="currentColor" />
          </svg>
          {locale === 'zh' ? '美国本土48州' : 'Lower 48'}
        </button>
      )}
      {pointers.map(({ name, bounds, right, top, angle, besideZoom }) => (
        <button
          key={name}
          type="button"
          className={right ? 'v3-pointer v3-pointer-right' : 'v3-pointer'}
          style={{ top, [right ? 'right' : 'left']: besideZoom ? 52 : 10 }}
          onClick={() => map.fitBounds(bounds, {
            padding: [Math.min(140, map.getSize().x * 0.26), 92],
            maxZoom: 10,
            animate: false,
          })}
        >
          <span style={{ transform: `rotate(${angle}rad)` }}><ArrowSvg size={17} /></span>
          {tr.states[name] || name}
        </button>
      ))}
    </div>
  )
}
