// Destination pins group repeat visits by the stored name in both languages.
export function countUniquePlaces(places: readonly { name: string }[]): number {
  return new Set(places.map(place => place.name)).size
}

export function hasMapCoordinates(place: { lat: number; lng: number }): boolean {
  return Boolean(Number(place.lat) && Number(place.lng))
}
