'use client'

import { use } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, MapPin, Phone, Clock, Store } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { OrderTracking } from '@/components/sections/order-tracking'
import { MOCK_ORDERS } from '@/lib/mock-data'
import { formatPrice, PAYMENT_METHODS } from '@/lib/india-utils'

interface OrderDetailPageProps {
  params: Promise<{ id: string }>
}

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  preparing: 'bg-orange-100 text-orange-700',
  ready: 'bg-purple-100 text-purple-700',
  picked_up: 'bg-indigo-100 text-indigo-700',
  on_the_way: 'bg-cyan-100 text-cyan-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
}

const statusLabels: Record<string, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  preparing: 'Preparing',
  ready: 'Ready',
  picked_up: 'Picked Up',
  on_the_way: 'On the Way',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
}

export default function OrderDetailPage({ params }: OrderDetailPageProps) {
  const { id } = use(params)
  const order = MOCK_ORDERS.find((o) => o.id === id)

  if (!order) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
        <h1 className="text-2xl font-bold text-foreground">Order not found</h1>
        <p className="mt-2 text-muted-foreground">
          The order you are looking for does not exist.
        </p>
        <Link href="/orders">
          <Button className="mt-4">View All Orders</Button>
        </Link>
      </div>
    )
  }

  const isActiveOrder = ['confirmed', 'preparing', 'ready', 'picked_up', 'on_the_way'].includes(
    order.status
  )

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6 flex items-center gap-4">
        <Link
          href="/orders"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:bg-secondary"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-xl font-bold text-foreground">Order #{order.id.slice(-4)}</h1>
          <p className="text-sm text-muted-foreground">
            {new Date(order.createdAt).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>
        <Badge className={statusColors[order.status]}>{statusLabels[order.status]}</Badge>
      </div>

      {/* Order Tracking */}
      {isActiveOrder && (
        <Card className="mb-6 p-6">
          <h2 className="mb-4 font-semibold text-foreground">Order Status</h2>
          <OrderTracking status={order.status} />

          {/* Estimated Delivery */}
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-primary/10 p-3">
            <Clock className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-medium text-foreground">Estimated Delivery</p>
              <p className="text-sm text-muted-foreground">
                {new Date(order.estimatedDelivery).toLocaleTimeString('en-IN', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Delivery Agent */}
      {order.deliveryAgent && isActiveOrder && (
        <Card className="mb-6 p-4">
          <h2 className="mb-3 font-semibold text-foreground">Delivery Partner</h2>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                {order.deliveryAgent.name.charAt(0)}
              </div>
              <div>
                <p className="font-medium text-foreground">{order.deliveryAgent.name}</p>
                <p className="text-sm text-muted-foreground">{order.deliveryAgent.vehicleNumber}</p>
              </div>
            </div>
            <a href={`tel:${order.deliveryAgent.phone}`}>
              <Button variant="outline" size="icon">
                <Phone className="h-4 w-4" />
              </Button>
            </a>
          </div>
        </Card>
      )}

      {/* Restaurant Info */}
      <Card className="mb-6 p-4">
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 overflow-hidden rounded-lg">
            <Image
              src={order.restaurant.image}
              alt={order.restaurant.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-foreground">{order.restaurant.name}</h2>
            <p className="text-sm text-muted-foreground">{order.restaurant.address}</p>
          </div>
          <Link href={`/restaurant/${order.restaurant.id}`}>
            <Button variant="outline" size="sm">
              <Store className="mr-1.5 h-4 w-4" />
              View
            </Button>
          </Link>
        </div>
      </Card>

      {/* Order Items */}
      <Card className="mb-6 p-4">
        <h2 className="mb-4 font-semibold text-foreground">Order Items</h2>
        <div className="space-y-3">
          {order.items.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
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
                <span className="text-foreground">
                  {item.menuItem.name} x {item.quantity}
                </span>
              </div>
              <span className="text-foreground">
                {formatPrice(item.menuItem.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* Delivery Address */}
      <Card className="mb-6 p-4">
        <h2 className="mb-3 font-semibold text-foreground">Delivery Address</h2>
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <div>
            <p className="font-medium text-foreground">{order.deliveryAddress.label}</p>
            <p className="text-sm text-muted-foreground">{order.deliveryAddress.fullAddress}</p>
          </div>
        </div>
      </Card>

      {/* Bill Details */}
      <Card className="mb-6 p-4">
        <h2 className="mb-4 font-semibold text-foreground">Bill Details</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Item Total</span>
            <span className="text-foreground">{formatPrice(order.totalAmount)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Delivery Fee</span>
            <span className="text-foreground">
              {order.deliveryFee === 0 ? 'FREE' : formatPrice(order.deliveryFee)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Taxes & Charges</span>
            <span className="text-foreground">{formatPrice(order.taxes)}</span>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between font-semibold">
            <span className="text-foreground">Grand Total</span>
            <span className="text-foreground">{formatPrice(order.grandTotal)}</span>
          </div>
        </div>
        <div className="mt-4 rounded-lg bg-muted p-3">
          <p className="text-sm text-muted-foreground">
            Paid via{' '}
            <span className="font-medium text-foreground">
              {PAYMENT_METHODS[order.paymentMethod].label}
            </span>
          </p>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex gap-3">
        <Button variant="outline" className="flex-1">
          Need Help?
        </Button>
        <Link href={`/restaurant/${order.restaurant.id}`} className="flex-1">
          <Button className="w-full">Reorder</Button>
        </Link>
      </div>
    </div>
  )
}
