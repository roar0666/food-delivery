'use client'

import { useState } from 'react'
import { MapPin, Navigation } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useLocation } from '@/lib/location-context'
import { validatePincode, getPincodeDetails } from '@/lib/india-utils'

interface LocationSearchProps {
  onLocationSet?: () => void
}

export function LocationSearch({ onLocationSet }: LocationSearchProps) {
  const { setLocation } = useLocation()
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

    onLocationSet?.()
  }

  const popularLocations = [
    { pincode: '110001', city: 'New Delhi' },
    { pincode: '400001', city: 'Mumbai' },
    { pincode: '560001', city: 'Bengaluru' },
    { pincode: '600001', city: 'Chennai' },
  ]

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={6}
            placeholder="Enter pincode"
            value={pincode}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, '')
              setPincode(value)
              setError('')
            }}
            className="pl-10"
          />
        </div>
        <Button type="submit">Find</Button>
      </form>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">Popular cities</p>
        <div className="flex flex-wrap gap-2">
          {popularLocations.map((loc) => (
            <button
              key={loc.pincode}
              onClick={() => {
                setLocation({
                  pincode: loc.pincode,
                  city: loc.city,
                  state: getPincodeDetails(loc.pincode)?.state || '',
                })
                onLocationSet?.()
              }}
              className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-sm text-foreground transition-colors hover:bg-secondary hover:border-primary"
            >
              {loc.city}
            </button>
          ))}
        </div>
      </div>

      <Button variant="outline" className="w-full gap-2">
        <Navigation className="h-4 w-4" />
        Use current location
      </Button>
    </div>
  )
}
