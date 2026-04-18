import Link from 'next/link'
import { CalendarDays, Heart, Users, Video, Bell, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'

export default function HomePage() {
  const features = [
    {
      icon: CalendarDays,
      title: 'Events & Programs',
      description: 'Stay updated with kirtan, path, smagam, and community events',
      link: '/events',
      color: 'text-blue-600',
    },
    {
      icon: Heart,
      title: 'Donate & Support',
      description: 'Contribute to langar, construction, and community services',
      link: '/donations',
      color: 'text-red-600',
    },
    {
      icon: Users,
      title: 'Volunteer Seva',
      description: 'Join our volunteer community and serve together',
      link: '/volunteers',
      color: 'text-green-600',
    },
    {
      icon: Video,
      title: 'Live Streaming',
      description: 'Watch daily programs and kirtan from anywhere',
      link: '#live',
      color: 'text-purple-600',
    },
    {
      icon: Bell,
      title: 'Stay Connected',
      description: 'Get notifications about programs and announcements',
      link: '#notifications',
      color: 'text-yellow-600',
    },
    {
      icon: TrendingUp,
      title: 'Transparency',
      description: 'View donation reports and community impact',
      link: '#reports',
      color: 'text-indigo-600',
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 to-orange-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to
            <br />
            <span className="text-orange-600">
              Gurudwara Shaheed Akali Baba Phoola Singh Ji
            </span>
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            ੴ ਸਤਿ ਨਾਮੁ ਕਰਤਾ ਪੁਰਖੁ
            <br />
            <span className="text-base">
              Serving the community with love, compassion, and devotion
            </span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/events">
              <Button size="lg" className="w-full sm:w-auto">
                View Upcoming Events
              </Button>
            </Link>
            <Link href="/donations">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Make a Donation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              How Can We Serve You?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore all the ways you can connect with our sangat and participate in seva
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Link key={feature.title} href={feature.link}>
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader>
                      <div className={`mb-4 ${feature.color}`}>
                        <Icon className="h-12 w-12" />
                      </div>
                      <CardTitle>{feature.title}</CardTitle>
                      <CardDescription className="text-base">
                        {feature.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Daily Schedule Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Daily Schedule</h2>
            <p className="text-gray-600">Join us for daily prayers and kirtan</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Morning</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Asa Di Var</span>
                    <span className="font-semibold">5:00 AM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sukhmani Sahib</span>
                    <span className="font-semibold">6:00 AM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Langar</span>
                    <span className="font-semibold">7:00 AM</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Afternoon</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rehras Sahib</span>
                    <span className="font-semibold">6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Kirtan</span>
                    <span className="font-semibold">6:30 PM</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Evening</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Kirtan Sohila</span>
                    <span className="font-semibold">9:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sukhasan</span>
                    <span className="font-semibold">9:30 PM</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
          <p className="text-xl mb-8 text-orange-100">
            Be part of a loving sangat dedicated to service and spirituality
          </p>
          <Link href="/volunteers">
            <Button size="lg" variant="secondary">
              Become a Volunteer
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
