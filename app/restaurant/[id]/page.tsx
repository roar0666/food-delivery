'use client'

import { use, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Star, Clock, MapPin, Tag, ArrowLeft, ShoppingBag, Leaf } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { MenuItemCard } from '@/components/sections/menu-item-card'
import { getRestaurantById, getMenuItemsByRestaurant, getMenuCategories } from '@/lib/mock-data'
import { formatPrice } from '@/lib/india-utils'
import { useCart } from '@/lib/cart-context'
import { cn } from '@/lib/utils'

interface RestaurantPageProps {
  params: Promise<{ id: string }>
}

export default function RestaurantPage({ params }: RestaurantPageProps) {
  const { id } = use(params)
  const restaurant = getRestaurantById(id)
  const menuItems = getMenuItemsByRestaurant(id)
  const categories = getMenuCategories(id)
  const { itemCount, subtotal, restaurant: cartRestaurant } = useCart()

  const [activeCategory, setActiveCategory] = useState(categories[0] || '')
  const [vegOnly, setVegOnly] = useState(false)

  const filteredItems = useMemo(() => {
    let items = menuItems
    if (vegOnly) {
      items = items.filter((item) => item.isVeg)
    }
    return items
  }, [menuItems, vegOnly])

  const itemsByCategory = useMemo(() => {
    const grouped: Record<string, typeof filteredItems> = {}
    filteredItems.forEach((item) => {
      if (!grouped[item.category]) {
        grouped[item.category] = []
      }
      grouped[item.category].push(item)
    })
    return grouped
  }, [filteredItems])

  if (!restaurant) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <h1 className="text-2xl font-bold text-foreground">Restaurant not found</h1>
        <p className="mt-2 text-muted-foreground">
          The restaurant you are looking for does not exist.
        </p>
        <Link href="/">
          <Button className="mt-4">Go back home</Button>
        </Link>
      </div>
    )
  }

  const showCartBar = itemCount > 0 && cartRestaurant?.id === restaurant.id

  return (
    <div className="pb-24">
      {/* Header Image */}
      <div className="relative h-48 w-full sm:h-64 lg:h-80">
        <Image
          src={restaurant.image}
          alt={restaurant.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Back Button */}
        <Link
          href="/"
          className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-md transition-colors hover:bg-white"
        >
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </Link>
      </div>

      {/* Restaurant Info */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-16 rounded-xl bg-card p-6 shadow-lg">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-foreground">{restaurant.name}</h1>
                {restaurant.isVeg && (
                  <Badge variant="secondary" className="gap-1 bg-green-100 text-green-700">
                    <Leaf className="h-3 w-3" />
                    Pure Veg
                  </Badge>
                )}
              </div>
              <p className="mt-1 text-muted-foreground">
                {restaurant.cuisine.join(', ')}
              </p>
              <div className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {restaurant.address}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 rounded-lg bg-green-600 px-2 py-1 text-sm font-semibold text-white">
                {restaurant.rating}
                <Star className="h-3.5 w-3.5 fill-current" />
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">
                  {restaurant.reviewCount.toLocaleString('en-IN')}+ ratings
                </p>
              </div>
            </div>
          </div>

          {/* Delivery Info */}
          <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-border pt-4 text-sm">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{restaurant.deliveryTime}</span>
            </div>
            <div className="h-4 w-px bg-border" />
            <span className="text-muted-foreground">
              {restaurant.deliveryFee === 0
                ? 'Free delivery'
                : `${formatPrice(restaurant.deliveryFee)} delivery fee`}
            </span>
            <div className="h-4 w-px bg-border" />
            <span className="text-muted-foreground">
              Min order {formatPrice(restaurant.minOrder)}
            </span>
          </div>

          {/* Offers */}
          {restaurant.offers.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {restaurant.offers.map((offer) => (
                <div
                  key={offer.code}
                  className="flex items-center gap-2 rounded-lg border border-dashed border-primary bg-primary/5 px-3 py-2"
                >
                  <Tag className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-primary">{offer.code}</p>
                    <p className="text-xs text-muted-foreground">{offer.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Menu Section */}
        <div className="mt-6">
          {/* Veg Filter */}
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground">Menu</h2>
            <Button
              variant={vegOnly ? 'default' : 'outline'}
              size="sm"
              className={cn('gap-1.5', vegOnly && 'bg-green-600 hover:bg-green-700')}
              onClick={() => setVegOnly(!vegOnly)}
            >
              <Leaf className="h-4 w-4" />
              Veg Only
            </Button>
          </div>

          {/* Category Tabs */}
          {categories.length > 1 && (
            <div className="mb-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={activeCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setActiveCategory(category)}
                  className="shrink-0"
                >
                  {category}
                  <Badge variant="secondary" className="ml-1.5">
                    {itemsByCategory[category]?.length || 0}
                  </Badge>
                </Button>
              ))}
            </div>
          )}

          {/* Menu Items */}
          <div className="space-y-4">
            {Object.entries(itemsByCategory).map(([category, items]) => (
              <div key={category} className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground">
                  {category} ({items.length})
                </h3>
                {items.map((item) => (
                  <MenuItemCard key={item.id} item={item} restaurant={restaurant} />
                ))}
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-muted-foreground">
                No items found. Try adjusting your filters.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Cart Bar */}
      {showCartBar && (
        <div className="fixed bottom-0 left-0 right-0 border-t border-border bg-card p-4 shadow-lg">
          <div className="mx-auto flex max-w-4xl items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <ShoppingBag className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{itemCount} items</p>
                <p className="font-semibold text-foreground">{formatPrice(subtotal)}</p>
              </div>
            </div>
            <Link href="/cart">
              <Button size="lg">View Cart</Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
