'use client'

import { useState } from 'react'
import { Search, Filter } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatPrice } from '@/lib/india-utils'
import { toast } from 'sonner'

type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'picked_up' | 'delivered' | 'cancelled'

interface DashboardOrder {
  id: string
  customer: string
  phone: string
  items: string
  total: number
  status: OrderStatus
  time: string
  paymentMethod: string
}

const orders: DashboardOrder[] = [
  {
    id: 'ORD-1234',
    customer: 'Rahul Sharma',
    phone: '+91 98765 43210',
    items: 'Butter Chicken, Garlic Naan x2',
    total: 480,
    status: 'preparing',
    time: '5 mins ago',
    paymentMethod: 'UPI',
  },
  {
    id: 'ORD-1233',
    customer: 'Priya Patel',
    phone: '+91 87654 32109',
    items: 'Dal Makhani, Roti x3, Raita',
    total: 345,
    status: 'ready',
    time: '12 mins ago',
    paymentMethod: 'COD',
  },
  {
    id: 'ORD-1232',
    customer: 'Amit Kumar',
    phone: '+91 76543 21098',
    items: 'Paneer Tikka, Chicken Biryani',
    total: 610,
    status: 'picked_up',
    time: '18 mins ago',
    paymentMethod: 'Card',
  },
  {
    id: 'ORD-1231',
    customer: 'Sneha Reddy',
    phone: '+91 65432 10987',
    items: 'Butter Chicken x2, Dal Makhani, Naan x4',
    total: 980,
    status: 'delivered',
    time: '35 mins ago',
    paymentMethod: 'UPI',
  },
  {
    id: 'ORD-1230',
    customer: 'Vikram Singh',
    phone: '+91 54321 09876',
    items: 'Chicken Biryani x3',
    total: 960,
    status: 'confirmed',
    time: '2 mins ago',
    paymentMethod: 'COD',
  },
]

const statusColors: Record<OrderStatus, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  preparing: 'bg-orange-100 text-orange-700',
  ready: 'bg-purple-100 text-purple-700',
  picked_up: 'bg-indigo-100 text-indigo-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
}

const statusLabels: Record<OrderStatus, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  preparing: 'Preparing',
  ready: 'Ready',
  picked_up: 'Picked Up',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
}

const statusFlow: Record<OrderStatus, OrderStatus | null> = {
  pending: 'confirmed',
  confirmed: 'preparing',
  preparing: 'ready',
  ready: 'picked_up',
  picked_up: 'delivered',
  delivered: null,
  cancelled: null,
}

export default function DashboardOrdersPage() {
  const [orderList, setOrderList] = useState(orders)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const filteredOrders = orderList.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    setOrderList((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    )
    toast.success(`Order ${orderId} updated to ${statusLabels[newStatus]}`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Orders</h1>
        <p className="text-muted-foreground">Manage and track your restaurant orders.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search orders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Orders</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="preparing">Preparing</SelectItem>
            <SelectItem value="ready">Ready</SelectItem>
            <SelectItem value="picked_up">Picked Up</SelectItem>
            <SelectItem value="delivered">Delivered</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Orders Table */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead className="hidden md:table-cell">Items</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden sm:table-cell">Payment</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => {
                const nextStatus = statusFlow[order.status]
                return (
                  <TableRow key={order.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium text-foreground">{order.id}</p>
                        <p className="text-xs text-muted-foreground">{order.time}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-foreground">{order.customer}</p>
                        <p className="text-xs text-muted-foreground">{order.phone}</p>
                      </div>
                    </TableCell>
                    <TableCell className="hidden max-w-[200px] md:table-cell">
                      <p className="truncate text-sm text-muted-foreground">{order.items}</p>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium text-foreground">
                        {formatPrice(order.total)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge className={statusColors[order.status]}>
                        {statusLabels[order.status]}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <span className="text-sm text-muted-foreground">{order.paymentMethod}</span>
                    </TableCell>
                    <TableCell>
                      {nextStatus && (
                        <Button
                          size="sm"
                          onClick={() => handleStatusChange(order.id, nextStatus)}
                        >
                          Mark {statusLabels[nextStatus]}
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>

        {filteredOrders.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-muted-foreground">No orders found</p>
          </div>
        )}
      </Card>
    </div>
  )
}
