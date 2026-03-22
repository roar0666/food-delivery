'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import { getPincodeDetails } from './india-utils'

interface Location {
  pincode: string
  city: string
  state: string
  area?: string
}

interface LocationContextType {
  location: Location | null
  setLocation: (location: Location | null) => void
  setLocationFromPincode: (pincode: string) => boolean
}

const LocationContext = createContext<LocationContextType | undefined>(undefined)

export function LocationProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState<Location | null>(null)

  const setLocationFromPincode = (pincode: string): boolean => {
    const details = getPincodeDetails(pincode)
    if (details) {
      setLocation({
        pincode,
        city: details.city,
        state: details.state,
      })
      return true
    }
    return false
  }

  return (
    <LocationContext.Provider value={{ location, setLocation, setLocationFromPincode }}>
      {children}
    </LocationContext.Provider>
  )
}

export function useLocation() {
  const context = useContext(LocationContext)
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider')
  }
  return context
}
