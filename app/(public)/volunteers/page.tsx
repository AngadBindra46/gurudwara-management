'use client'

import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Users, Heart, Calendar, CheckCircle } from 'lucide-react'
import { toast } from 'sonner'

export default function VolunteersPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    skills: [] as string[],
    availability: '',
  })

  const skillOptions = [
    'Langar Seva',
    'Cleaning',
    'Event Setup',
    'Teaching Gurbani',
    'Kirtan',
    'Technical Support',
    'Social Media',
    'Photography',
    'Administration',
    'Other',
  ]

  const toggleSkill = (skill: string) => {
    setFormData({
      ...formData,
      skills: formData.skills.includes(skill)
        ? formData.skills.filter((s) => s !== skill)
        : [...formData.skills, skill],
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Please fill in all required fields')
      return
    }

    if (formData.skills.length === 0) {
      toast.error('Please select at least one skill')
      return
    }

    // Here you would save to Supabase
    toast.success('Thank you for registering! We will contact you soon.')

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      skills: [],
      availability: '',
    })
  }

  const benefits = [
    {
      icon: Heart,
      title: 'Serve the Community',
      description: 'Make a meaningful impact through selfless service',
    },
    {
      icon: Users,
      title: 'Join the Sangat',
      description: 'Connect with like-minded individuals',
    },
    {
      icon: Calendar,
      title: 'Flexible Schedule',
      description: 'Choose times that work for you',
    },
    {
      icon: CheckCircle,
      title: 'Make a Difference',
      description: 'Contribute to various community programs',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Users className="mx-auto h-16 w-16 text-orange-600 mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Join Our Volunteer Community
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Serve through seva and be part of something bigger
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Benefits */}
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Why Volunteer With Us?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit) => {
                const Icon = benefit.icon
                return (
                  <Card key={benefit.title}>
                    <CardHeader>
                      <Icon className="h-10 w-10 text-orange-600 mb-2" />
                      <CardTitle className="text-lg">{benefit.title}</CardTitle>
                      <CardDescription>{benefit.description}</CardDescription>
                    </CardHeader>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>

        {/* Registration Form */}
        <div className="max-w-3xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Volunteer Registration</CardTitle>
              <CardDescription>
                Fill out the form below and we'll get in touch with you soon
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <Input
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <Input
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Skills & Interests * (Select all that apply)
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {skillOptions.map((skill) => (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => toggleSkill(skill)}
                        className={`py-2 px-4 border-2 rounded-lg text-sm font-medium transition-all ${
                          formData.skills.includes(skill)
                            ? 'border-orange-600 bg-orange-50 text-orange-600'
                            : 'border-gray-200 hover:border-orange-300'
                        }`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Availability
                  </label>
                  <textarea
                    placeholder="Tell us when you're available to volunteer (e.g., weekends, evenings, specific days)"
                    value={formData.availability}
                    onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-orange-600"
                    rows={4}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Register as Volunteer
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Current Opportunities */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Current Volunteer Opportunities</CardTitle>
              <CardDescription>Here are some ways you can help right now</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Daily Langar Seva</h4>
                    <p className="text-sm text-gray-600">
                      Help prepare and serve langar. Morning and evening shifts available.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Event Coordination</h4>
                    <p className="text-sm text-gray-600">
                      Assist with organizing monthly smagams and special programs.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Gurbani Classes</h4>
                    <p className="text-sm text-gray-600">
                      Teach Punjabi or Gurbani to children on weekends.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Technical Support</h4>
                    <p className="text-sm text-gray-600">
                      Help with live streaming, website, and social media management.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
