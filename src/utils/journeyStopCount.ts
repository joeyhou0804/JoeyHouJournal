import { countUniquePlaces, hasMapCoordinates } from './placeCount'

type NamedLocation = { name: string; lat: number; lng: number }

export function isJourneyHome(place: NamedLocation, home: NamedLocation | null): boolean {
  return !!home && (
    place.name === home.name ||
    (Math.abs(Number(home.lat) - Number(place.lat)) < 0.0001 &&
      Math.abs(Number(home.lng) - Number(place.lng)) < 0.0001)
  )
}

// Match the map's name-based pin groups, excluding the entire home group.
export function countJourneyStops(places: NamedLocation[], home: NamedLocation | null): number {
  const mappedPlaces = places.filter(hasMapCoordinates)
  const homeNames = new Set(mappedPlaces.filter(place => isJourneyHome(place, home)).map(place => place.name))
  return countUniquePlaces(mappedPlaces.filter(place => !homeNames.has(place.name)))
}
