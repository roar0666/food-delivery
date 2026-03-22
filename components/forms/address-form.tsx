'use client'

import { useState, useEffect } from 'react'
import { MapPin, Home, Briefcase, MapPinned } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { validatePincode, getPincodeDetails, INDIAN_STATES } from '@/lib/india-utils'
import { cn } from '@/lib/utils'
import type { Address } from '@/lib/types'

interface AddressFormProps {
  onSave: (address: Address) => void
  initialAddress?: Address | null
}

const addressLabels = [
  { value: 'Home', icon: Home },
  { value: 'Office', icon: Briefcase },
  { value: 'Other', icon: MapPinned },
]

export function AddressForm({ onSave, initialAddress }: AddressFormProps) {
  const [label, setLabel] = useState(initialAddress?.label || 'Home')
  const [building, setBuilding] = useState(initialAddress?.building || '')
  const [street, setStreet] = useState(initialAddress?.street || '')
  const [area, setArea] = useState(initialAddress?.area || '')
  const [city, setCity] = useState(initialAddress?.city || '')
  const [state, setState] = useState(initialAddress?.state || '')
  const [pincode, setPincode] = useState(initialAddress?.pincode || '')
  const [landmark, setLandmark] = useState(initialAddress?.landmark || '')
  const [phone, setPhone] = useState(initialAddress?.phone || '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Auto-fill city and state from pincode
  useEffect(() => {
    if (pincode.length === 6 && validatePincode(pincode)) {
      const details = getPincodeDetails(pincode)
      if (details) {
        setCity(details.city)
        setState(details.state)
      }
    }
  }, [pincode])

  const validate = () => {
    const newErrors: Record<string, string> = {}

    if (!building.trim()) newErrors.building = 'Building/House is required'
    if (!street.trim()) newErrors.street = 'Street is required'
    if (!area.trim()) newErrors.area = 'Area is required'
    if (!city.trim()) newErrors.city = 'City is required'
    if (!state.trim()) newErrors.state = 'State is required'
    if (!validatePincode(pincode)) newErrors.pincode = 'Valid 6-digit pincode required'
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) {
      newErrors.phone = 'Valid phone number required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    const address: Address = {
      id: initialAddress?.id || `addr-${Date.now()}`,
      label,
      fullAddress: `${building}, ${street}, ${area}, ${city}, ${state} ${pincode}`,
      building,
      street,
      area,
      city,
      state,
      pincode,
      landmark: landmark || undefined,
      phone,
    }

    onSave(address)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Address Label */}
      <div>
        <p className="mb-2 text-sm font-medium text-foreground">Save as</p>
        <div className="flex gap-2">
          {addressLabels.map(({ value, icon: Icon }) => (
            <Button
              key={value}
              type="button"
              variant={label === value ? 'default' : 'outline'}
              size="sm"
              className="gap-1.5"
              onClick={() => setLabel(value)}
            >
              <Icon className="h-4 w-4" />
              {value}
            </Button>
          ))}
        </div>
      </div>

      {/* Building/House */}
      <FieldGroup>
        <Field>
          <FieldLabel>Flat / House / Building *</FieldLabel>
          <Input
            value={building}
            onChange={(e) => setBuilding(e.target.value)}
            placeholder="e.g., A-101, Green Valley Apartments"
            className={errors.building ? 'border-destructive' : ''}
          />
          {errors.building && (
            <p className="text-sm text-destructive">{errors.building}</p>
          )}
        </Field>
      </FieldGroup>

      {/* Street */}
      <FieldGroup>
        <Field>
          <FieldLabel>Street / Road *</FieldLabel>
          <Input
            value={street}
            onChange={(e) => setStreet(e.target.value)}
            placeholder="e.g., MG Road"
            className={errors.street ? 'border-destructive' : ''}
          />
          {errors.street && (
            <p className="text-sm text-destructive">{errors.street}</p>
          )}
        </Field>
      </FieldGroup>

      {/* Area */}
      <FieldGroup>
        <Field>
          <FieldLabel>Area / Locality *</FieldLabel>
          <Input
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="e.g., Koramangala"
            className={errors.area ? 'border-destructive' : ''}
          />
          {errors.area && (
            <p className="text-sm text-destructive">{errors.area}</p>
          )}
        </Field>
      </FieldGroup>

      {/* Pincode, City, State */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <FieldGroup>
          <Field>
            <FieldLabel>Pincode *</FieldLabel>
            <Input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={pincode}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '')
                setPincode(value)
              }}
              placeholder="560001"
              className={errors.pincode ? 'border-destructive' : ''}
            />
            {errors.pincode && (
              <p className="text-sm text-destructive">{errors.pincode}</p>
            )}
          </Field>
        </FieldGroup>

        <FieldGroup>
          <Field>
            <FieldLabel>City *</FieldLabel>
            <Input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Bengaluru"
              className={errors.city ? 'border-destructive' : ''}
            />
          </Field>
        </FieldGroup>

        <FieldGroup>
          <Field>
            <FieldLabel>State *</FieldLabel>
            <Input
              value={state}
              onChange={(e) => setState(e.target.value)}
              placeholder="Karnataka"
              className={errors.state ? 'border-destructive' : ''}
            />
          </Field>
        </FieldGroup>
      </div>

      {/* Landmark */}
      <FieldGroup>
        <Field>
          <FieldLabel>Landmark (optional)</FieldLabel>
          <Input
            value={landmark}
            onChange={(e) => setLandmark(e.target.value)}
            placeholder="e.g., Near City Mall"
          />
        </Field>
      </FieldGroup>

      {/* Phone */}
      <FieldGroup>
        <Field>
          <FieldLabel>Phone Number *</FieldLabel>
          <Input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className={errors.phone ? 'border-destructive' : ''}
          />
          {errors.phone && (
            <p className="text-sm text-destructive">{errors.phone}</p>
          )}
        </Field>
      </FieldGroup>

      <Button type="submit" className="w-full">
        Save Address
      </Button>
    </form>
  )
}
