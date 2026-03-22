'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { CartItem, MenuItem, Restaurant } from './types'

interface CartContextType {
  items: CartItem[]
  restaurant: Restaurant | null
  addItem: (item: MenuItem, restaurant: Restaurant, quantity?: number) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  getItemQuantity: (itemId: string) => number
  subtotal: number
  itemCount: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null)

  const addItem = useCallback((item: MenuItem, rest: Restaurant, quantity = 1) => {
    setItems(prev => {
      // If cart has items from different restaurant, clear first
      if (restaurant && restaurant.id !== rest.id) {
        setRestaurant(rest)
        return [{ menuItem: item, quantity }]
      }

      // Set restaurant if not set
      if (!restaurant) {
        setRestaurant(rest)
      }

      // Check if item already exists
      const existingIndex = prev.findIndex(i => i.menuItem.id === item.id)
      if (existingIndex >= 0) {
        const updated = [...prev]
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        }
        return updated
      }

      return [...prev, { menuItem: item, quantity }]
    })
  }, [restaurant])

  const removeItem = useCallback((itemId: string) => {
    setItems(prev => {
      const filtered = prev.filter(i => i.menuItem.id !== itemId)
      if (filtered.length === 0) {
        setRestaurant(null)
      }
      return filtered
    })
  }, [])

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId)
      return
    }

    setItems(prev =>
      prev.map(i =>
        i.menuItem.id === itemId ? { ...i, quantity } : i
      )
    )
  }, [removeItem])

  const clearCart = useCallback(() => {
    setItems([])
    setRestaurant(null)
  }, [])

  const getItemQuantity = useCallback((itemId: string) => {
    const item = items.find(i => i.menuItem.id === itemId)
    return item?.quantity || 0
  }, [items])

  const subtotal = items.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0)
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        restaurant,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        getItemQuantity,
        subtotal,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
