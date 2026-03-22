'use client'

import { cn } from '@/lib/utils'

interface CuisineFilterProps {
  cuisines: string[]
  selected: string | null
  onSelect: (cuisine: string | null) => void
}

const cuisineIcons: Record<string, string> = {
  'North Indian': 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=80&h=80&fit=crop',
  'South Indian': 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=80&h=80&fit=crop',
  'Chinese': 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=80&h=80&fit=crop',
  'Biryani': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=80&h=80&fit=crop',
  'Pizza': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=80&h=80&fit=crop',
  'Fast Food': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=80&h=80&fit=crop',
  'Street Food': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=80&h=80&fit=crop',
  'Desserts': 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=80&h=80&fit=crop',
  'Beverages': 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=80&h=80&fit=crop',
}

export function CuisineFilter({ cuisines, selected, onSelect }: CuisineFilterProps) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
      {cuisines.map((cuisine) => (
        <button
          key={cuisine}
          onClick={() => onSelect(selected === cuisine ? null : cuisine)}
          className={cn(
            'flex flex-col items-center gap-2 rounded-xl p-2 transition-all min-w-[80px]',
            selected === cuisine
              ? 'bg-primary/10 ring-2 ring-primary'
              : 'hover:bg-secondary'
          )}
        >
          <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cuisineIcons[cuisine] || `https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=80&h=80&fit=crop`}
              alt={cuisine}
              className="h-full w-full object-cover"
            />
          </div>
          <span className={cn(
            'text-xs font-medium text-center whitespace-nowrap',
            selected === cuisine ? 'text-primary' : 'text-muted-foreground'
          )}>
            {cuisine}
          </span>
        </button>
      ))}
    </div>
  )
}
