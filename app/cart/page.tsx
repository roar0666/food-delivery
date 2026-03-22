'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Plus, Minus, Trash2, MapPin, Tag, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { PaymentMethodSelector } from '@/components/forms/payment-method-selector'
import { AddressForm } from '@/components/forms/address-form'
import { useCart } from '@/lib/cart-context'
import { formatPrice } from '@/lib/india-utils'
import type { PaymentMethod, Address } from '@/lib/types'
import { MOCK_USER } from '@/lib/mock-data'
import { toast } from 'sonner'

export default function CartPage() {
  const router = useRouter()
  const { items, restaurant, updateQuantity, removeItem, clearCart, subtotal } = useCart()
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi')
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(MOCK_USER.addresses[0])
  const [showAddressForm, setShowAddressForm] = useState(false)
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null)

  // Calculate totals
  const deliveryFee = restaurant?.deliveryFee || 0
  const discount = appliedCoupon ? Math.min(subtotal * 0.2, 100) : 0
  const taxes = Math.round((subtotal - discount) * 0.05)
  const grandTotal = subtotal - discount + deliveryFee + taxes

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'FIRST50' || couponCode.toUpperCase() === 'WELCOME20') {
      setAppliedCoupon(couponCode.toUpperCase())
      toast.success('Coupon applied successfully!')
    } else {
      toast.error('Invalid coupon code')
    }
  }

  const handlePlaceOrder = () => {
    if (!selectedAddress) {
      toast.error('Please select a delivery address')
      return
    }

    // Simulate order placement
    toast.success('Order placed successfully!')
    clearCart()
    router.push('/orders/order-2')
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="mb-6 flex justify-center">
          <div className="rounded-full bg-muted p-6">
            <svg
              className="h-16 w-16 text-muted-foreground"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
          </div>
        </div>
        <h1 className="text-2xl font-bold text-foreground">Your cart is empty</h1>
        <p className="mt-2 text-muted-foreground">
          Looks like you have not added anything to your cart yet.
        </p>
        <Link href="/">
          <Button className="mt-6">Browse Restaurants</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6 flex items-center gap-4">
        <Link
          href={restaurant ? `/restaurant/${restaurant.id}` : '/'}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:bg-secondary"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-foreground">Your Cart</h1>
          {restaurant && (
            <p className="text-sm text-muted-foreground">from {restaurant.name}</p>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Cart Items */}
        <div className="space-y-4 lg:col-span-3">
          {/* Items Card */}
          <Card className="p-4">
            <h2 className="mb-4 font-semibold text-foreground">Items in your cart</h2>
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.menuItem.id} className="flex gap-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={item.menuItem.image}
                      alt={item.menuItem.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <div
                            className={`h-4 w-4 rounded border-2 flex items-center justify-center ${
                              item.menuItem.isVeg ? 'border-green-600' : 'border-red-600'
                            }`}
                          >
                            <div
                              className={`h-2 w-2 rounded-full ${
                                item.menuItem.isVeg ? 'bg-green-600' : 'bg-red-600'
                              }`}
                            />
                          </div>
                          <h3 className="font-medium text-foreground">{item.menuItem.name}</h3>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {formatPrice(item.menuItem.price)}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.menuItem.id)}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-1 rounded-lg border border-border">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="min-w-[24px] text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      <p className="font-medium text-foreground">
                        {formatPrice(item.menuItem.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Coupon */}
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <Tag className="h-5 w-5 text-primary" />
              <div className="flex-1">
                {appliedCoupon ? (
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-primary">{appliedCoupon} applied</p>
                      <p className="text-sm text-muted-foreground">
                        You saved {formatPrice(discount)}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setAppliedCoupon(null)
                        setCouponCode('')
                      }}
                    >
                      Remove
                    </Button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter coupon code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1"
                    />
                    <Button variant="outline" onClick={handleApplyCoupon}>
                      Apply
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </Card>

          {/* Delivery Address */}
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-foreground">Delivery Address</h2>
              <Button variant="ghost" size="sm" onClick={() => setShowAddressForm(true)}>
                {selectedAddress ? 'Change' : 'Add'}
              </Button>
            </div>
            {selectedAddress ? (
              <div className="mt-3 flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-medium text-foreground">{selectedAddress.label}</p>
                  <p className="text-sm text-muted-foreground">{selectedAddress.fullAddress}</p>
                  <p className="text-sm text-muted-foreground">{selectedAddress.phone}</p>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowAddressForm(true)}
                className="mt-3 flex w-full items-center justify-between rounded-lg border border-dashed border-primary bg-primary/5 p-4 text-left transition-colors hover:bg-primary/10"
              >
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span className="font-medium text-primary">Add delivery address</span>
                </div>
                <ChevronRight className="h-5 w-5 text-primary" />
              </button>
            )}
          </Card>

          {/* Payment Method */}
          <Card className="p-4">
            <PaymentMethodSelector value={paymentMethod} onChange={setPaymentMethod} />
          </Card>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-2">
          <Card className="sticky top-20 p-4">
            <h2 className="mb-4 font-semibold text-foreground">Bill Details</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Item Total</span>
                <span className="text-foreground">{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-muted-foreground">Delivery Fee</span>
                <span className="text-foreground">
                  {deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">GST & Charges</span>
                <span className="text-foreground">{formatPrice(taxes)}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-base font-semibold">
                <span className="text-foreground">To Pay</span>
                <span className="text-foreground">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            <Button
              className="mt-6 w-full"
              size="lg"
              onClick={handlePlaceOrder}
              disabled={!selectedAddress}
            >
              Place Order - {formatPrice(grandTotal)}
            </Button>

            {paymentMethod === 'cod' && (
              <p className="mt-2 text-center text-xs text-muted-foreground">
                Pay {formatPrice(grandTotal)} on delivery
              </p>
            )}
          </Card>
        </div>
      </div>

      {/* Address Form Dialog */}
      <Dialog open={showAddressForm} onOpenChange={setShowAddressForm}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Add Delivery Address</DialogTitle>
          </DialogHeader>
          <AddressForm
            initialAddress={selectedAddress}
            onSave={(address) => {
              setSelectedAddress(address)
              setShowAddressForm(false)
              toast.success('Address saved!')
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
