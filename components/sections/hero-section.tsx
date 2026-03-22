'use client'

import { useState } from 'react'
import { MapPin, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useLocation } from '@/lib/location-context'
import { validatePincode, getPincodeDetails } from '@/lib/india-utils'

export function HeroSection() {
  const { location, setLocation } = useLocation()
  const [pincode, setPincode] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!validatePincode(pincode)) {
      setError('Please enter a valid 6-digit pincode')
      return
    }

    const details = getPincodeDetails(pincode)
    if (!details) {
      setError('Sorry, we do not deliver to this pincode yet')
      return
    }

    setLocation({
      pincode,
      city: details.city,
      state: details.state,
    })
  }

  if (location) {
    return null
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/5 py-16 sm:py-24">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Hungry? We have got you covered
          </h1>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Order from your favorite restaurants with lightning-fast delivery.
            Available in major cities across India.
          </p>

          {/* Location Input */}
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <div className="relative w-full max-w-xs">
              <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={6}
                placeholder="Enter your pincode"
                value={pincode}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '')
                  setPincode(value)
                  setError('')
                }}
                className="h-12 pl-10 text-base"
              />
            </div>
            <Button type="submit" size="lg" className="w-full gap-2 sm:w-auto">
              Find Food
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          {error && (
            <p className="mt-2 text-sm text-destructive">{error}</p>
          )}

          {/* Popular Cities */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="text-sm text-muted-foreground">Popular:</span>
            {['Delhi', 'Mumbai', 'Bengaluru', 'Chennai'].map((city) => (
              <button
                key={city}
                onClick={() => {
                  const pincodes: Record<string, string> = {
                    'Delhi': '110001',
                    'Mumbai': '400001',
                    'Bengaluru': '560001',
                    'Chennai': '600001',
                  }
                  const pin = pincodes[city]
                  const details = getPincodeDetails(pin)
                  if (details) {
                    setLocation({ pincode: pin, ...details })
                  }
                }}
                className="rounded-full border border-border bg-card px-3 py-1 text-sm text-foreground transition-colors hover:border-primary hover:bg-primary/5"
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
