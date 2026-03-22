// Core types for India Food Delivery App

export interface Restaurant {
  id: string
  name: string
  cuisine: string[]
  rating: number
  reviewCount: number
  deliveryTime: string
  deliveryFee: number
  minOrder: number
  image: string
  isVeg: boolean
  offers: Offer[]
  serviceArea: string[]
  address: string
  isOpen: boolean
}

export interface MenuItem {
  id: string
  restaurantId: string
  name: string
  description: string
  price: number
  category: string
  image: string
  isVeg: boolean
  isBestseller: boolean
  customizations?: Customization[]
}

export interface Customization {
  name: string
  options: CustomizationOption[]
  required: boolean
  maxSelect: number
}

export interface CustomizationOption {
  name: string
  price: number
}

export interface Offer {
  code: string
  description: string
  discount: number
  minOrder: number
}

export interface CartItem {
  menuItem: MenuItem
  quantity: number
  customizations?: Record<string, string[]>
}

export interface Address {
  id: string
  label: string
  fullAddress: string
  building: string
  street: string
  area: string
  city: string
  state: string
  pincode: string
  landmark?: string
  phone: string
}

export interface User {
  id: string
  name: string
  phone: string
  email?: string
  addresses: Address[]
}

export type PaymentMethod = 'upi' | 'card' | 'cod'

export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'picked_up'
  | 'on_the_way'
  | 'delivered'
  | 'cancelled'

export interface Order {
  id: string
  userId: string
  restaurant: Restaurant
  items: CartItem[]
  totalAmount: number
  deliveryFee: number
  taxes: number
  grandTotal: number
  status: OrderStatus
  paymentMethod: PaymentMethod
  deliveryAddress: Address
  createdAt: string
  estimatedDelivery: string
  deliveryAgent?: DeliveryAgent
}

export interface DeliveryAgent {
  id: string
  name: string
  phone: string
  vehicleNumber: string
}

export interface RestaurantUser {
  id: string
  restaurantId: string
  name: string
  phone: string
  email: string
}

export type CuisineType = 
  | 'North Indian'
  | 'South Indian'
  | 'Chinese'
  | 'Italian'
  | 'Mughlai'
  | 'Street Food'
  | 'Biryani'
  | 'Fast Food'
  | 'Desserts'
  | 'Beverages'
  | 'Pizza'
  | 'Thali'
