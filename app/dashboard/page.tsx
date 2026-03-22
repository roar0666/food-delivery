'use client'

import { Package, IndianRupee, Clock, TrendingUp, ChefHat, Bike } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/india-utils'

const stats = [
  {
    label: "Today's Orders",
    value: '24',
    change: '+12%',
    icon: Package,
    trend: 'up',
  },
  {
    label: "Today's Revenue",
    value: formatPrice(18450),
    change: '+8%',
    icon: IndianRupee,
    trend: 'up',
  },
  {
    label: 'Avg. Prep Time',
    value: '22 mins',
    change: '-3 mins',
    icon: Clock,
    trend: 'down',
  },
  {
    label: 'This Week',
    value: formatPrice(125000),
    change: '+15%',
    icon: TrendingUp,
    trend: 'up',
  },
]

const recentOrders = [
  {
    id: 'ORD-1234',
    items: 'Butter Chicken, Garlic Naan x2',
    total: 480,
    status: 'preparing',
    time: '5 mins ago',
  },
  {
    id: 'ORD-1233',
    items: 'Dal Makhani, Roti x3',
    total: 345,
    status: 'ready',
    time: '12 mins ago',
  },
  {
    id: 'ORD-1232',
    items: 'Paneer Tikka, Chicken Biryani',
    total: 610,
    status: 'picked_up',
    time: '18 mins ago',
  },
  {
    id: 'ORD-1231',
    items: 'Butter Chicken x2, Dal Makhani',
    total: 980,
    status: 'delivered',
    time: '35 mins ago',
  },
]

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  preparing: 'bg-orange-100 text-orange-700',
  ready: 'bg-purple-100 text-purple-700',
  picked_up: 'bg-indigo-100 text-indigo-700',
  delivered: 'bg-green-100 text-green-700',
}

const statusLabels: Record<string, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  preparing: 'Preparing',
  ready: 'Ready',
  picked_up: 'Picked Up',
  delivered: 'Delivered',
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here is your restaurant overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <Badge
                  variant="secondary"
                  className={
                    stat.trend === 'up'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-blue-100 text-blue-700'
                  }
                >
                  {stat.change}
                </Badge>
              </div>
              <div className="mt-3">
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Order Status Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="flex items-center gap-4 p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100">
            <ChefHat className="h-6 w-6 text-orange-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">5</p>
            <p className="text-sm text-muted-foreground">Being Prepared</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4 p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100">
            <Package className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">3</p>
            <p className="text-sm text-muted-foreground">Ready for Pickup</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4 p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-100">
            <Bike className="h-6 w-6 text-cyan-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">8</p>
            <p className="text-sm text-muted-foreground">Out for Delivery</p>
          </div>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card className="p-4">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-foreground">Recent Orders</h2>
          <Button variant="ghost" size="sm">
            View All
          </Button>
        </div>
        <div className="space-y-3">
          {recentOrders.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between rounded-lg border border-border p-3"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">{order.id}</span>
                  <Badge className={statusColors[order.status]}>
                    {statusLabels[order.status]}
                  </Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
                  {order.items}
                </p>
              </div>
              <div className="text-right">
                <p className="font-medium text-foreground">{formatPrice(order.total)}</p>
                <p className="text-xs text-muted-foreground">{order.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
