// India-specific utilities

/**
 * Format price in Indian Rupees
 */
export function formatPrice(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`
}

/**
 * Format price with decimal places
 */
export function formatPriceWithDecimals(amount: number): string {
  return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

/**
 * Validate Indian pincode (6 digits)
 */
export function validatePincode(pincode: string): boolean {
  const pincodeRegex = /^[1-9][0-9]{5}$/
  return pincodeRegex.test(pincode)
}

/**
 * Format Indian phone number
 */
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`
  }
  if (cleaned.length === 12 && cleaned.startsWith('91')) {
    return `+${cleaned.slice(0, 2)} ${cleaned.slice(2, 7)} ${cleaned.slice(7)}`
  }
  return phone
}

/**
 * Validate Indian phone number
 */
export function validatePhoneNumber(phone: string): boolean {
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length === 10) {
    return /^[6-9]\d{9}$/.test(cleaned)
  }
  if (cleaned.length === 12) {
    return /^91[6-9]\d{9}$/.test(cleaned)
  }
  return false
}

/**
 * Get city and state from pincode (mock data)
 */
export function getPincodeDetails(pincode: string): { city: string; state: string } | null {
  const pincodeMap: Record<string, { city: string; state: string }> = {
    '110001': { city: 'New Delhi', state: 'Delhi' },
    '110002': { city: 'New Delhi', state: 'Delhi' },
    '110003': { city: 'New Delhi', state: 'Delhi' },
    '400001': { city: 'Mumbai', state: 'Maharashtra' },
    '400002': { city: 'Mumbai', state: 'Maharashtra' },
    '400050': { city: 'Mumbai', state: 'Maharashtra' },
    '400051': { city: 'Mumbai', state: 'Maharashtra' },
    '560001': { city: 'Bengaluru', state: 'Karnataka' },
    '560002': { city: 'Bengaluru', state: 'Karnataka' },
    '560034': { city: 'Bengaluru', state: 'Karnataka' },
    '600001': { city: 'Chennai', state: 'Tamil Nadu' },
    '600002': { city: 'Chennai', state: 'Tamil Nadu' },
    '700001': { city: 'Kolkata', state: 'West Bengal' },
    '700002': { city: 'Kolkata', state: 'West Bengal' },
    '500001': { city: 'Hyderabad', state: 'Telangana' },
    '500002': { city: 'Hyderabad', state: 'Telangana' },
    '411001': { city: 'Pune', state: 'Maharashtra' },
    '411002': { city: 'Pune', state: 'Maharashtra' },
    '380001': { city: 'Ahmedabad', state: 'Gujarat' },
    '380002': { city: 'Ahmedabad', state: 'Gujarat' },
    '302001': { city: 'Jaipur', state: 'Rajasthan' },
    '302002': { city: 'Jaipur', state: 'Rajasthan' },
    '226001': { city: 'Lucknow', state: 'Uttar Pradesh' },
    '226002': { city: 'Lucknow', state: 'Uttar Pradesh' },
  }
  
  return pincodeMap[pincode] || null
}

/**
 * Format address in Indian format
 */
export function formatAddress(address: {
  building?: string
  street?: string
  area?: string
  city: string
  state: string
  pincode: string
}): string {
  const parts = [
    address.building,
    address.street,
    address.area,
    address.city,
    address.state,
    address.pincode
  ].filter(Boolean)
  
  return parts.join(', ')
}

/**
 * Get UPI app icon name
 */
export function getUpiAppIcon(appName: string): string {
  const icons: Record<string, string> = {
    'googlepay': 'google-pay',
    'phonepe': 'phone-pe',
    'paytm': 'paytm',
    'bhim': 'bhim',
    'amazonpay': 'amazon-pay'
  }
  return icons[appName.toLowerCase()] || 'upi'
}

/**
 * Calculate delivery time based on distance
 */
export function calculateDeliveryTime(distanceKm: number): string {
  const baseTime = 15 // minutes for preparation
  const travelTime = Math.ceil(distanceKm * 4) // 4 minutes per km
  const totalTime = baseTime + travelTime
  
  if (totalTime <= 30) {
    return '25-30 mins'
  } else if (totalTime <= 45) {
    return '35-45 mins'
  } else {
    return '45-60 mins'
  }
}

/**
 * Calculate delivery fee based on distance
 */
export function calculateDeliveryFee(distanceKm: number, orderAmount: number): number {
  if (orderAmount >= 500) {
    return 0 // Free delivery for orders above ₹500
  }
  
  const baseFee = 20
  const perKmFee = 5
  
  return Math.min(baseFee + Math.ceil(distanceKm * perKmFee), 60)
}

/**
 * Indian states list
 */
export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
] as const

/**
 * Popular cuisines in India
 */
export const CUISINES = [
  'North Indian',
  'South Indian',
  'Chinese',
  'Italian',
  'Mughlai',
  'Street Food',
  'Biryani',
  'Fast Food',
  'Desserts',
  'Beverages',
  'Pizza',
  'Thali',
  'Bengali',
  'Gujarati',
  'Rajasthani',
  'Punjabi',
  'Hyderabadi',
  'Kerala',
  'Continental',
  'Mexican',
] as const

/**
 * Payment method labels
 */
export const PAYMENT_METHODS = {
  upi: {
    label: 'UPI',
    description: 'Google Pay, PhonePe, Paytm',
  },
  card: {
    label: 'Card',
    description: 'Debit/Credit Card',
  },
  cod: {
    label: 'Cash on Delivery',
    description: 'Pay when delivered',
  },
} as const
