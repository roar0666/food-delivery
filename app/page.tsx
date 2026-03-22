'use client'

import { useState, useMemo } from 'react'
import { HeroSection } from '@/components/sections/hero-section'
import { RestaurantCard } from '@/components/sections/restaurant-card'
import { CuisineFilter } from '@/components/sections/cuisine-filter'
import { FilterBar, type SortOption } from '@/components/sections/filter-bar'
import { useLocation } from '@/lib/location-context'
import { MOCK_RESTAURANTS } from '@/lib/mock-data'
import { CUISINES } from '@/lib/india-utils'

export default function HomePage() {
  const { location } = useLocation()
  const [selectedCuisine, setSelectedCuisine] = useState<string | null>(null)
  const [vegOnly, setVegOnly] = useState(false)
  const [sortBy, setSortBy] = useState<SortOption>('relevance')
  const [showRatingFilter, setShowRatingFilter] = useState(false)

  const filteredRestaurants = useMemo(() => {
    let restaurants = [...MOCK_RESTAURANTS]

    // Filter by cuisine
    if (selectedCuisine) {
      restaurants = restaurants.filter((r) =>
        r.cuisine.includes(selectedCuisine)
      )
    }

    // Filter by veg only
    if (vegOnly) {
      restaurants = restaurants.filter((r) => r.isVeg)
    }

    // Filter by rating
    if (showRatingFilter) {
      restaurants = restaurants.filter((r) => r.rating >= 4.0)
    }

    // Sort
    switch (sortBy) {
      case 'rating':
        restaurants.sort((a, b) => b.rating - a.rating)
        break
      case 'delivery_time':
        restaurants.sort((a, b) => {
          const aTime = parseInt(a.deliveryTime)
          const bTime = parseInt(b.deliveryTime)
          return aTime - bTime
        })
        break
      case 'cost_low':
        restaurants.sort((a, b) => a.minOrder - b.minOrder)
        break
      case 'cost_high':
        restaurants.sort((a, b) => b.minOrder - a.minOrder)
        break
      default:
        break
    }

    return restaurants
  }, [selectedCuisine, vegOnly, sortBy, showRatingFilter])

  const availableCuisines = useMemo(() => {
    const cuisineSet = new Set<string>()
    MOCK_RESTAURANTS.forEach((r) => {
      r.cuisine.forEach((c) => cuisineSet.add(c))
    })
    return Array.from(cuisineSet)
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Section - Shows when no location */}
      <HeroSection />

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {location && (
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">
              Restaurants near {location.city}
            </h1>
            <p className="text-muted-foreground">
              {filteredRestaurants.length} restaurants delivering to {location.pincode}
            </p>
          </div>
        )}

        {/* Cuisine Filter */}
        <section className="mb-6">
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            What are you craving?
          </h2>
          <CuisineFilter
            cuisines={availableCuisines}
            selected={selectedCuisine}
            onSelect={setSelectedCuisine}
          />
        </section>

        {/* Filter Bar */}
        <section className="mb-6">
          <FilterBar
            vegOnly={vegOnly}
            onVegOnlyChange={setVegOnly}
            sortBy={sortBy}
            onSortChange={setSortBy}
            showRatingFilter={showRatingFilter}
            onRatingFilterChange={setShowRatingFilter}
          />
        </section>

        {/* Restaurant Grid */}
        <section>
          {filteredRestaurants.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 rounded-full bg-muted p-4">
                <svg
                  className="h-12 w-12 text-muted-foreground"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                No restaurants found
              </h3>
              <p className="mt-1 text-muted-foreground">
                Try adjusting your filters or search for a different cuisine
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
