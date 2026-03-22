'use client'

import { Check, Clock, ChefHat, Package, Bike, Home } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { OrderStatus } from '@/lib/types'

interface OrderTrackingProps {
  status: OrderStatus
}

const steps = [
  { status: 'confirmed', label: 'Order Confirmed', icon: Check },
  { status: 'preparing', label: 'Preparing', icon: ChefHat },
  { status: 'ready', label: 'Ready for Pickup', icon: Package },
  { status: 'picked_up', label: 'Picked Up', icon: Bike },
  { status: 'on_the_way', label: 'On the Way', icon: Bike },
  { status: 'delivered', label: 'Delivered', icon: Home },
]

const statusOrder: OrderStatus[] = [
  'pending',
  'confirmed',
  'preparing',
  'ready',
  'picked_up',
  'on_the_way',
  'delivered',
]

export function OrderTracking({ status }: OrderTrackingProps) {
  const currentIndex = statusOrder.indexOf(status)

  // Filter steps to show relevant ones
  const visibleSteps = steps.filter((step) => {
    const stepIndex = statusOrder.indexOf(step.status as OrderStatus)
    // Show completed steps + current + next
    return stepIndex <= currentIndex + 1
  })

  return (
    <div className="relative">
      {visibleSteps.map((step, index) => {
        const stepIndex = statusOrder.indexOf(step.status as OrderStatus)
        const isCompleted = stepIndex <= currentIndex
        const isCurrent = step.status === status
        const isLast = index === visibleSteps.length - 1
        const Icon = step.icon

        return (
          <div key={step.status} className="flex gap-4">
            {/* Icon & Line */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all',
                  isCompleted
                    ? 'border-primary bg-primary text-primary-foreground'
                    : isCurrent
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border bg-muted text-muted-foreground'
                )}
              >
                <Icon className="h-5 w-5" />
              </div>
              {!isLast && (
                <div
                  className={cn(
                    'h-12 w-0.5 transition-colors',
                    isCompleted ? 'bg-primary' : 'bg-border'
                  )}
                />
              )}
            </div>

            {/* Content */}
            <div className="flex-1 pb-8">
              <p
                className={cn(
                  'font-medium',
                  isCompleted || isCurrent ? 'text-foreground' : 'text-muted-foreground'
                )}
              >
                {step.label}
              </p>
              {isCurrent && (
                <p className="mt-1 text-sm text-primary">In progress...</p>
              )}
              {isCompleted && !isCurrent && (
                <p className="mt-1 text-sm text-muted-foreground">Completed</p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
