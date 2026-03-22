'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Star, Clock, Leaf, Tag } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { Restaurant } from '@/lib/types'
import { formatPrice } from '@/lib/india-utils'

interface RestaurantCardProps {
  restaurant: Restaurant
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link href={`/restaurant/${restaurant.id}`}>
      <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={restaurant.image}
            alt={restaurant.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {/* Offer Badge */}
          {restaurant.offers.length > 0 && (
            <div className="absolute bottom-2 left-2 right-2">
              <div className="flex items-center gap-1.5 rounded-md bg-primary px-2.5 py-1.5 text-xs font-semibold text-primary-foreground">
                <Tag className="h-3 w-3" />
                {restaurant.offers[0].description}
              </div>
            </div>
          )}
          {/* Veg Badge */}
          {restaurant.isVeg && (
            <Badge
              variant="secondary"
              className="absolute right-2 top-2 gap-1 bg-green-100 text-green-700"
            >
              <Leaf className="h-3 w-3" />
              Pure Veg
            </Badge>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="mb-2 flex items-start justify-between gap-2">
            <h3 className="font-semibold text-foreground line-clamp-1 text-balance">
              {restaurant.name}
            </h3>
            <div className="flex shrink-0 items-center gap-1 rounded bg-green-600 px-1.5 py-0.5 text-xs font-semibold text-white">
              {restaurant.rating}
              <Star className="h-3 w-3 fill-current" />
            </div>
          </div>

          <p className="mb-2 text-sm text-muted-foreground line-clamp-1">
            {restaurant.cuisine.join(', ')}
          </p>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              <span>{restaurant.deliveryTime}</span>
            </div>
            <span>
              {restaurant.deliveryFee === 0
                ? 'Free delivery'
                : `${formatPrice(restaurant.deliveryFee)} delivery`}
            </span>
          </div>
        </div>
      </Card>
    </Link>
  )
}
