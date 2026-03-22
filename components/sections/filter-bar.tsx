'use client'

import { useState } from 'react'
import { SlidersHorizontal, Leaf, Star, Zap, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

export type SortOption = 'relevance' | 'rating' | 'delivery_time' | 'cost_low' | 'cost_high'

interface FilterBarProps {
  vegOnly: boolean
  onVegOnlyChange: (value: boolean) => void
  sortBy: SortOption
  onSortChange: (value: SortOption) => void
  showRatingFilter: boolean
  onRatingFilterChange: (value: boolean) => void
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'rating', label: 'Rating' },
  { value: 'delivery_time', label: 'Delivery Time' },
  { value: 'cost_low', label: 'Cost: Low to High' },
  { value: 'cost_high', label: 'Cost: High to Low' },
]

export function FilterBar({
  vegOnly,
  onVegOnlyChange,
  sortBy,
  onSortChange,
  showRatingFilter,
  onRatingFilterChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Filter Toggle */}
      <Button variant="outline" size="sm" className="gap-2">
        <SlidersHorizontal className="h-4 w-4" />
        <span className="hidden sm:inline">Filters</span>
      </Button>

      {/* Sort Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="gap-2">
            Sort by
            <ChevronDown className="h-3 w-3" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          {sortOptions.map((option) => (
            <DropdownMenuItem
              key={option.value}
              onClick={() => onSortChange(option.value)}
              className={cn(sortBy === option.value && 'bg-secondary')}
            >
              {option.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Quick Filters */}
      <Button
        variant={vegOnly ? 'default' : 'outline'}
        size="sm"
        className={cn(
          'gap-1.5',
          vegOnly && 'bg-green-600 hover:bg-green-700'
        )}
        onClick={() => onVegOnlyChange(!vegOnly)}
      >
        <Leaf className="h-4 w-4" />
        <span className="hidden sm:inline">Pure Veg</span>
      </Button>

      <Button
        variant={showRatingFilter ? 'default' : 'outline'}
        size="sm"
        className="gap-1.5"
        onClick={() => onRatingFilterChange(!showRatingFilter)}
      >
        <Star className="h-4 w-4" />
        <span className="hidden sm:inline">Rating 4.0+</span>
      </Button>

      <Button variant="outline" size="sm" className="gap-1.5">
        <Zap className="h-4 w-4" />
        <span className="hidden sm:inline">Fast Delivery</span>
      </Button>
    </div>
  )
}
