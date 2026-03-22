'use client'

import { Smartphone, CreditCard, Banknote, Check } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { PaymentMethod } from '@/lib/types'
import { PAYMENT_METHODS } from '@/lib/india-utils'

interface PaymentMethodSelectorProps {
  value: PaymentMethod
  onChange: (value: PaymentMethod) => void
}

const paymentIcons: Record<PaymentMethod, React.ComponentType<{ className?: string }>> = {
  upi: Smartphone,
  card: CreditCard,
  cod: Banknote,
}

export function PaymentMethodSelector({ value, onChange }: PaymentMethodSelectorProps) {
  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-foreground">Payment Method</h3>
      <div className="grid gap-3">
        {(Object.keys(PAYMENT_METHODS) as PaymentMethod[]).map((method) => {
          const Icon = paymentIcons[method]
          const info = PAYMENT_METHODS[method]
          const isSelected = value === method

          return (
            <Card
              key={method}
              className={cn(
                'cursor-pointer p-4 transition-all',
                isSelected
                  ? 'border-primary bg-primary/5 ring-1 ring-primary'
                  : 'hover:border-muted-foreground/30'
              )}
              onClick={() => onChange(method)}
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-lg',
                    isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{info.label}</p>
                  <p className="text-sm text-muted-foreground">{info.description}</p>
                </div>
                {isSelected && (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-4 w-4" />
                  </div>
                )}
              </div>

              {/* UPI Apps */}
              {method === 'upi' && isSelected && (
                <div className="mt-4 border-t border-border pt-4">
                  <p className="mb-3 text-sm text-muted-foreground">Select UPI app</p>
                  <div className="flex flex-wrap gap-3">
                    {['Google Pay', 'PhonePe', 'Paytm', 'BHIM'].map((app) => (
                      <button
                        key={app}
                        className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm transition-colors hover:border-primary hover:bg-primary/5"
                      >
                        <div className="h-6 w-6 rounded bg-muted" />
                        {app}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}
