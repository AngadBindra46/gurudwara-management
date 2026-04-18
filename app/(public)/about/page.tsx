import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Heart, Users, CalendarDays, TrendingUp } from 'lucide-react'

export default function AboutPage() {
  const stats = [
    { icon: Users, label: 'Daily Visitors', value: '500+' },
    { icon: CalendarDays, label: 'Annual Events', value: '50+' },
    { icon: Heart, label: 'Volunteers', value: '200+' },
    { icon: TrendingUp, label: 'Years of Service', value: '25+' },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            About Our Gurudwara
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A place of worship, community, and service dedicated to the teachings of the Sikh Gurus
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <div key={stat.label} className="text-center">
                  <Icon className="mx-auto h-10 w-10 text-orange-600 mb-3" />
                  <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our History</h2>
            <p className="text-gray-600 mb-6">
              Gurudwara Shaheed Akali Baba Phoola Singh Ji has been serving the community for over
              25 years. Named after the great warrior and martyr Akali Phoola Singh Ji, our
              Gurudwara stands as a testament to courage, devotion, and selfless service.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Our Mission</h2>
            <p className="text-gray-600 mb-6">
              We are committed to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Promoting the teachings and values of Sikhism</li>
              <li>Providing spiritual guidance and support to the community</li>
              <li>Serving free langar to all visitors without discrimination</li>
              <li>Organizing educational programs and classes for all ages</li>
              <li>Supporting those in need through various seva initiatives</li>
              <li>Fostering a welcoming environment for all</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <Card>
                <CardHeader>
                  <CardTitle>Seva</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">
                    Selfless service to the community without expectation of reward
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Simran</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">
                    Meditation and remembrance of Waheguru in daily life
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Sangat</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">
                    Building community through congregation and fellowship
                  </p>
                </CardContent>
              </Card>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-6">Facilities</h2>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Main Prayer Hall with capacity for 500+ sangat</li>
              <li>Community Langar Hall serving daily meals</li>
              <li>Library with Gurbani and Sikh literature</li>
              <li>Classrooms for Punjabi and Gurbani lessons</li>
              <li>Large parking area for visitors</li>
              <li>Modern audio/visual equipment for programs</li>
              <li>Live streaming facilities for remote participation</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Get Involved</h2>
            <p className="text-gray-600 mb-6">
              There are many ways to connect with our community:
            </p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Attend our daily programs and weekly smagams</li>
              <li>Volunteer for langar seva or event organization</li>
              <li>Support our initiatives through donations</li>
              <li>Participate in educational classes and programs</li>
              <li>Join us for special celebrations and festivals</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Visit Us</h2>
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Address</h3>
                  <p className="text-gray-600">
                    {process.env.NEXT_PUBLIC_GURUDWARA_ADDRESS || 'Address not set'}
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Contact</h3>
                  <p className="text-gray-600">
                    Phone: {process.env.NEXT_PUBLIC_GURUDWARA_PHONE || 'Phone not set'}
                  </p>
                  <p className="text-gray-600">
                    Email: {process.env.NEXT_PUBLIC_GURUDWARA_EMAIL || 'Email not set'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
