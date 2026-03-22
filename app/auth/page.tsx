'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Phone, Mail, Lock, User, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'
import { validatePhoneNumber } from '@/lib/india-utils'
import { toast } from 'sonner'

type AuthStep = 'phone' | 'otp' | 'details'

export default function AuthPage() {
  const router = useRouter()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [step, setStep] = useState<AuthStep>('phone')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})

    const cleanPhone = phone.replace(/\D/g, '')
    if (!validatePhoneNumber(cleanPhone)) {
      setErrors({ phone: 'Please enter a valid 10-digit mobile number' })
      return
    }

    // Simulate OTP sent
    toast.success('OTP sent to your mobile number')
    setStep('otp')
  }

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})

    if (otp.length !== 6) {
      setErrors({ otp: 'Please enter the 6-digit OTP' })
      return
    }

    // Simulate OTP verification
    if (mode === 'signup') {
      setStep('details')
    } else {
      toast.success('Login successful!')
      router.push('/')
    }
  }

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})

    if (!name.trim()) {
      setErrors({ name: 'Name is required' })
      return
    }

    // Simulate signup
    toast.success('Account created successfully!')
    router.push('/')
  }

  const renderPhoneStep = () => (
    <form onSubmit={handleSendOTP} className="space-y-4">
      <FieldGroup>
        <Field>
          <FieldLabel>Mobile Number</FieldLabel>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <span className="text-sm text-muted-foreground">+91</span>
            </div>
            <Input
              type="tel"
              inputMode="numeric"
              maxLength={10}
              placeholder="98765 43210"
              value={phone}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '')
                setPhone(value)
              }}
              className={`pl-12 ${errors.phone ? 'border-destructive' : ''}`}
            />
          </div>
          {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
        </Field>
      </FieldGroup>

      <Button type="submit" className="w-full gap-2">
        Continue
        <ArrowRight className="h-4 w-4" />
      </Button>
    </form>
  )

  const renderOTPStep = () => (
    <form onSubmit={handleVerifyOTP} className="space-y-4">
      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          Enter the OTP sent to +91 {phone}
        </p>
        <button
          type="button"
          onClick={() => setStep('phone')}
          className="text-sm text-primary hover:underline"
        >
          Change number
        </button>
      </div>

      <div className="flex justify-center">
        <InputOTP maxLength={6} value={otp} onChange={setOtp}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </div>

      {errors.otp && (
        <p className="text-center text-sm text-destructive">{errors.otp}</p>
      )}

      <Button type="submit" className="w-full" disabled={otp.length !== 6}>
        Verify OTP
      </Button>

      <div className="text-center">
        <button
          type="button"
          onClick={() => toast.success('OTP resent!')}
          className="text-sm text-muted-foreground hover:text-primary"
        >
          Resend OTP
        </button>
      </div>
    </form>
  )

  const renderDetailsStep = () => (
    <form onSubmit={handleSignup} className="space-y-4">
      <FieldGroup>
        <Field>
          <FieldLabel>Full Name</FieldLabel>
          <div className="relative">
            <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`pl-10 ${errors.name ? 'border-destructive' : ''}`}
            />
          </div>
          {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
        </Field>
      </FieldGroup>

      <FieldGroup>
        <Field>
          <FieldLabel>Email (optional)</FieldLabel>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="email"
              placeholder="email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10"
            />
          </div>
        </Field>
      </FieldGroup>

      <Button type="submit" className="w-full">
        Create Account
      </Button>
    </form>
  )

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-8">
      <Card className="w-full max-w-md p-6">
        {/* Back Button */}
        {step !== 'phone' && (
          <button
            onClick={() => setStep(step === 'details' ? 'otp' : 'phone')}
            className="mb-4 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
        )}

        {/* Header */}
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary">
            <span className="text-2xl font-bold text-primary-foreground">K</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground">
            {step === 'details'
              ? 'Complete your profile'
              : mode === 'login'
              ? 'Welcome back'
              : 'Create account'}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {step === 'phone'
              ? 'Enter your mobile number to continue'
              : step === 'otp'
              ? 'Verify your mobile number'
              : 'Just a few more details'}
          </p>
        </div>

        {/* Tabs - Only show on phone step */}
        {step === 'phone' && (
          <Tabs
            value={mode}
            onValueChange={(v) => setMode(v as 'login' | 'signup')}
            className="mb-6"
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
          </Tabs>
        )}

        {/* Form Steps */}
        {step === 'phone' && renderPhoneStep()}
        {step === 'otp' && renderOTPStep()}
        {step === 'details' && renderDetailsStep()}

        {/* Terms */}
        <p className="mt-6 text-center text-xs text-muted-foreground">
          By continuing, you agree to our{' '}
          <button className="text-primary hover:underline">Terms of Service</button>
          {' and '}
          <button className="text-primary hover:underline">Privacy Policy</button>
        </p>
      </Card>
    </div>
  )
}
