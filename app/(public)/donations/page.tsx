'use client'

import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Heart, CreditCard, Building, Users, Sparkles } from 'lucide-react'
import { toast } from 'sonner'

export default function DonationsPage() {
  const [donationType, setDonationType] = useState('general')
  const [amount, setAmount] = useState('')
  const [customAmount, setCustomAmount] = useState('')
  const [donorInfo, setDonorInfo] = useState({
    name: '',
    email: '',
    phone: '',
    isAnonymous: false,
  })

  const donationTypes = [
    { id: 'general', label: 'General Fund', icon: Heart, description: 'Support overall operations' },
    { id: 'langar', label: 'Langar Seva', icon: Users, description: 'Feed the community' },
    { id: 'construction', label: 'Building Fund', icon: Building, description: 'Infrastructure development' },
    { id: 'event', label: 'Event Sponsorship', icon: Sparkles, description: 'Support special programs' },
  ]

  const quickAmounts = [501, 1001, 2501, 5001, 11000]

  const handleDonation = async () => {
    const finalAmount = customAmount || amount

    if (!finalAmount || parseFloat(finalAmount) <= 0) {
      toast.error('Please enter a valid amount')
      return
    }

    if (!donorInfo.name || !donorInfo.email || !donorInfo.phone) {
      toast.error('Please fill in all required fields')
      return
    }

    // Here you would integrate with Razorpay/PayPal
    // For now, we'll show a success message
    toast.success('Processing donation...')

    // Example Razorpay integration would go here
    console.log({
      amount: finalAmount,
      type: donationType,
      donor: donorInfo,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Heart className="mx-auto h-16 w-16 text-orange-600 mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Support Our Mission
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Your generous donations help us serve the community through langar, programs, and seva
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Donation Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Donation Type */}
            <Card>
              <CardHeader>
                <CardTitle>Choose Donation Purpose</CardTitle>
                <CardDescription>Select where you'd like your donation to go</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {donationTypes.map((type) => {
                    const Icon = type.icon
                    return (
                      <div
                        key={type.id}
                        onClick={() => setDonationType(type.id)}
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          donationType === type.id
                            ? 'border-orange-600 bg-orange-50'
                            : 'border-gray-200 hover:border-orange-300'
                        }`}
                      >
                        <Icon
                          className={`h-8 w-8 mb-2 ${
                            donationType === type.id ? 'text-orange-600' : 'text-gray-600'
                          }`}
                        />
                        <h3 className="font-semibold text-gray-900">{type.label}</h3>
                        <p className="text-sm text-gray-600">{type.description}</p>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Amount Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Select Amount</CardTitle>
                <CardDescription>Choose a preset amount or enter your own</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                  {quickAmounts.map((amt) => (
                    <button
                      key={amt}
                      onClick={() => {
                        setAmount(amt.toString())
                        setCustomAmount('')
                      }}
                      className={`py-3 px-4 border-2 rounded-lg font-semibold transition-all ${
                        amount === amt.toString() && !customAmount
                          ? 'border-orange-600 bg-orange-50 text-orange-600'
                          : 'border-gray-200 hover:border-orange-300'
                      }`}
                    >
                      ₹{amt}
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Or enter custom amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                      ₹
                    </span>
                    <Input
                      type="number"
                      placeholder="Enter amount"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value)
                        setAmount('')
                      }}
                      className="pl-8"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Donor Information */}
            <Card>
              <CardHeader>
                <CardTitle>Your Information</CardTitle>
                <CardDescription>We'll send you a receipt for tax purposes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <Input
                    placeholder="Enter your name"
                    value={donorInfo.name}
                    onChange={(e) => setDonorInfo({ ...donorInfo, name: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={donorInfo.email}
                    onChange={(e) => setDonorInfo({ ...donorInfo, email: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <Input
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={donorInfo.phone}
                    onChange={(e) => setDonorInfo({ ...donorInfo, phone: e.target.value })}
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="anonymous"
                    checked={donorInfo.isAnonymous}
                    onChange={(e) =>
                      setDonorInfo({ ...donorInfo, isAnonymous: e.target.checked })
                    }
                    className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                  />
                  <label htmlFor="anonymous" className="ml-2 text-sm text-gray-700">
                    Make this donation anonymous
                  </label>
                </div>
              </CardContent>
            </Card>

            {/* Payment Button */}
            <Button onClick={handleDonation} size="lg" className="w-full">
              <CreditCard className="mr-2 h-5 w-5" />
              Proceed to Payment
            </Button>
          </div>

          {/* Right Column - Impact Stats */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Your Impact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-orange-50 rounded-lg">
                  <div className="text-3xl font-bold text-orange-600">
                    ₹{customAmount || amount || '0'}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">Your contribution</p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">What your donation provides:</h4>
                  {donationType === 'langar' && (
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• ₹501 feeds 25 people</li>
                      <li>• ₹1001 feeds 50 people</li>
                      <li>• ₹5001 feeds 250 people</li>
                    </ul>
                  )}
                  {donationType === 'general' && (
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• Utilities and maintenance</li>
                      <li>• Daily programs and kirtan</li>
                      <li>• Community services</li>
                    </ul>
                  )}
                  {donationType === 'construction' && (
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• Building improvements</li>
                      <li>• New facilities</li>
                      <li>• Infrastructure upgrades</li>
                    </ul>
                  )}
                  {donationType === 'event' && (
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• Special programs</li>
                      <li>• Guest ragis and kirtanis</li>
                      <li>• Festival celebrations</li>
                    </ul>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Impact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-2xl font-bold text-gray-900">₹2.5L+</div>
                  <p className="text-sm text-gray-600">Raised this month</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">150+</div>
                  <p className="text-sm text-gray-600">Generous donors</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">5000+</div>
                  <p className="text-sm text-gray-600">People served daily</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
