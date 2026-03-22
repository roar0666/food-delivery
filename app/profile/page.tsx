'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  User,
  MapPin,
  Package,
  CreditCard,
  HelpCircle,
  LogOut,
  ChevronRight,
  Plus,
  Pencil,
  Trash2,
  Phone,
  Mail,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { AddressForm } from '@/components/forms/address-form'
import { MOCK_USER } from '@/lib/mock-data'
import type { Address } from '@/lib/types'
import { toast } from 'sonner'

export default function ProfilePage() {
  const user = MOCK_USER
  const [addresses, setAddresses] = useState<Address[]>(user.addresses)
  const [showAddressForm, setShowAddressForm] = useState(false)
  const [editingAddress, setEditingAddress] = useState<Address | null>(null)
  const [deletingAddress, setDeletingAddress] = useState<Address | null>(null)

  const handleSaveAddress = (address: Address) => {
    if (editingAddress) {
      setAddresses((prev) =>
        prev.map((a) => (a.id === editingAddress.id ? address : a))
      )
      toast.success('Address updated!')
    } else {
      setAddresses((prev) => [...prev, address])
      toast.success('Address added!')
    }
    setShowAddressForm(false)
    setEditingAddress(null)
  }

  const handleDeleteAddress = () => {
    if (deletingAddress) {
      setAddresses((prev) => prev.filter((a) => a.id !== deletingAddress.id))
      toast.success('Address deleted!')
      setDeletingAddress(null)
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Profile Header */}
      <Card className="mb-6 p-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarFallback className="bg-primary text-xl text-primary-foreground">
              {user.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-foreground">{user.name}</h1>
            <div className="mt-1 flex flex-col gap-1 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" />
                {user.phone}
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" />
                {user.email}
              </div>
            </div>
          </div>
          <Button variant="outline" size="sm">
            <Pencil className="mr-1.5 h-4 w-4" />
            Edit
          </Button>
        </div>
      </Card>

      {/* Quick Links */}
      <div className="mb-6 grid grid-cols-2 gap-4">
        <Link href="/orders">
          <Card className="flex items-center gap-3 p-4 transition-shadow hover:shadow-md">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <p className="font-medium text-foreground">My Orders</p>
              <p className="text-sm text-muted-foreground">Track & reorder</p>
            </div>
          </Card>
        </Link>
        <Card className="flex items-center gap-3 p-4 transition-shadow hover:shadow-md cursor-pointer">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <CreditCard className="h-5 w-5" />
          </div>
          <div>
            <p className="font-medium text-foreground">Payments</p>
            <p className="text-sm text-muted-foreground">Saved cards</p>
          </div>
        </Card>
      </div>

      {/* Saved Addresses */}
      <Card className="mb-6 p-4">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-foreground">Saved Addresses</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setEditingAddress(null)
              setShowAddressForm(true)
            }}
          >
            <Plus className="mr-1.5 h-4 w-4" />
            Add New
          </Button>
        </div>

        <div className="space-y-3">
          {addresses.map((address) => (
            <div
              key={address.id}
              className="flex items-start gap-3 rounded-lg border border-border p-3"
            >
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{address.label}</Badge>
                </div>
                <p className="mt-1 text-sm text-foreground">{address.fullAddress}</p>
                <p className="text-sm text-muted-foreground">{address.phone}</p>
              </div>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => {
                    setEditingAddress(address)
                    setShowAddressForm(true)
                  }}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-destructive"
                  onClick={() => setDeletingAddress(address)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}

          {addresses.length === 0 && (
            <div className="py-8 text-center">
              <MapPin className="mx-auto h-12 w-12 text-muted-foreground/50" />
              <p className="mt-2 text-muted-foreground">No saved addresses</p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setEditingAddress(null)
                  setShowAddressForm(true)
                }}
              >
                Add Address
              </Button>
            </div>
          )}
        </div>
      </Card>

      {/* Other Options */}
      <Card className="p-2">
        <button className="flex w-full items-center gap-3 rounded-lg p-3 transition-colors hover:bg-secondary">
          <HelpCircle className="h-5 w-5 text-muted-foreground" />
          <span className="flex-1 text-left font-medium text-foreground">Help & Support</span>
          <ChevronRight className="h-5 w-5 text-muted-foreground" />
        </button>
        <Separator />
        <button className="flex w-full items-center gap-3 rounded-lg p-3 text-destructive transition-colors hover:bg-destructive/10">
          <LogOut className="h-5 w-5" />
          <span className="flex-1 text-left font-medium">Logout</span>
        </button>
      </Card>

      {/* Address Form Dialog */}
      <Dialog open={showAddressForm} onOpenChange={setShowAddressForm}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingAddress ? 'Edit Address' : 'Add New Address'}
            </DialogTitle>
          </DialogHeader>
          <AddressForm initialAddress={editingAddress} onSave={handleSaveAddress} />
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deletingAddress} onOpenChange={() => setDeletingAddress(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Address</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this address? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteAddress}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
