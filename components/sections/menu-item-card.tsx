'use client'

import Image from 'next/image'
import { Leaf, Star, Plus, Minus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { MenuItem, Restaurant } from '@/lib/types'
import { formatPrice } from '@/lib/india-utils'
import { useCart } from '@/lib/cart-context'

interface MenuItemCardProps {
  item: MenuItem
  restaurant: Restaurant
}

export function MenuItemCard({ item, restaurant }: MenuItemCardProps) {
  const { addItem, removeItem, getItemQuantity, updateQuantity } = useCart()
  const quantity = getItemQuantity(item.id)

  const handleAdd = () => {
    addItem(item, restaurant, 1)
  }

  const handleIncrease = () => {
    updateQuantity(item.id, quantity + 1)
  }

  const handleDecrease = () => {
    if (quantity > 1) {
      updateQuantity(item.id, quantity - 1)
    } else {
      removeItem(item.id)
    }
  }

  return (
    <Card className="flex gap-4 p-4">
      {/* Content */}
      <div className="flex flex-1 flex-col">
        {/* Veg/Non-veg indicator */}
        <div className="mb-2 flex items-center gap-2">
          <div
            className={`flex h-5 w-5 items-center justify-center rounded border-2 ${
              item.isVeg
                ? 'border-green-600'
                : 'border-red-600'
            }`}
          >
            <div
              className={`h-2.5 w-2.5 rounded-full ${
                item.isVeg ? 'bg-green-600' : 'bg-red-600'
              }`}
            />
          </div>
          {item.isBestseller && (
            <Badge variant="secondary" className="gap-1 bg-amber-100 text-amber-700">
              <Star className="h-3 w-3 fill-current" />
              Bestseller
            </Badge>
          )}
        </div>

        {/* Name & Price */}
        <h3 className="font-semibold text-foreground">{item.name}</h3>
        <p className="text-sm font-medium text-foreground">
          {formatPrice(item.price)}
        </p>

        {/* Description */}
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
          {item.description}
        </p>
      </div>

      {/* Image & Add Button */}
      <div className="relative flex flex-col items-center">
        <div className="relative h-24 w-24 overflow-hidden rounded-lg sm:h-28 sm:w-28">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
            sizes="112px"
          />
        </div>

        {/* Add/Quantity Button */}
        <div className="absolute -bottom-3">
          {quantity === 0 ? (
            <Button
              size="sm"
              onClick={handleAdd}
              className="h-8 gap-1 rounded-lg bg-card px-4 text-primary shadow-md hover:bg-card border border-primary"
            >
              <Plus className="h-4 w-4" />
              ADD
            </Button>
          ) : (
            <div className="flex items-center gap-1 rounded-lg bg-primary px-1 py-0.5 shadow-md">
              <Button
                size="icon"
                variant="ghost"
                className="h-6 w-6 text-primary-foreground hover:bg-primary-foreground/20"
                onClick={handleDecrease}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="min-w-[20px] text-center text-sm font-semibold text-primary-foreground">
                {quantity}
              </span>
              <Button
                size="icon"
                variant="ghost"
                className="h-6 w-6 text-primary-foreground hover:bg-primary-foreground/20"
                onClick={handleIncrease}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}
