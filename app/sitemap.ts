import { MetadataRoute } from 'next'
import { getAllJourneys, getAllDestinations, getAllFoods } from '@/lib/db'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.joeyhoujournal.com'

  const [journeys, destinations, foods] = await Promise.all([
    getAllJourneys(), getAllDestinations(), getAllFoods(),
  ])

  const routes = ['', '/journeys', '/destinations', '/foods', '/maps'].map(path => ({
    url: baseUrl + path,
    changeFrequency: 'weekly' as const,
    priority: path ? 0.8 : 1,
  }))

  // Journey detail pages
  const journeyRoutes = journeys.map((journey) => ({
    url: `${baseUrl}/journeys/${journey.slug}`,
    lastModified: new Date(journey.updated_at || journey.created_at || new Date()),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  // Destination detail pages
  const destinationRoutes = destinations.map((destination) => ({
    url: `${baseUrl}/destinations/${destination.id}`,
    lastModified: new Date(destination.updated_at || destination.created_at || new Date()),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const foodRoutes = foods.map(food => ({
    url: `${baseUrl}/foods/${food.id}`,
    lastModified: new Date(food.updated_at || food.created_at),
  }))

  return [...routes, ...journeyRoutes, ...destinationRoutes, ...foodRoutes]
}
