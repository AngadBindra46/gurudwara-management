import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { CalendarDays, Heart, Users, TrendingUp, Bell, Video } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function AdminDashboard() {
  // In a real app, fetch this data from Supabase
  const stats = [
    {
      title: 'Total Donations',
      value: '₹2,45,000',
      change: '+12.5%',
      trend: 'up',
      icon: Heart,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Upcoming Events',
      value: '12',
      change: '3 this week',
      trend: 'neutral',
      icon: CalendarDays,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Active Volunteers',
      value: '156',
      change: '+8 new',
      trend: 'up',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Event Registrations',
      value: '342',
      change: '+23 today',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ]

  const quickActions = [
    {
      title: 'Create Event',
      description: 'Add a new program or event',
      href: '/admin/events/new',
      icon: CalendarDays,
      color: 'text-blue-600',
    },
    {
      title: 'Send Notification',
      description: 'Email or SMS to community',
      href: '/admin/notifications',
      icon: Bell,
      color: 'text-yellow-600',
    },
    {
      title: 'Manage Volunteers',
      description: 'View and assign tasks',
      href: '/admin/volunteers',
      icon: Users,
      color: 'text-purple-600',
    },
    {
      title: 'View Donations',
      description: 'Track donation history',
      href: '/admin/donations',
      icon: Heart,
      color: 'text-red-600',
    },
  ]

  const recentActivity = [
    { type: 'donation', message: 'New donation of ₹5,001 received', time: '5 minutes ago' },
    { type: 'registration', message: '3 new registrations for Vaisakhi Smagam', time: '1 hour ago' },
    { type: 'volunteer', message: 'New volunteer joined: Harpreet Singh', time: '2 hours ago' },
    { type: 'event', message: 'Event created: Sukhmani Sahib Path', time: '3 hours ago' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back! Here's what's happening today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.title}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                      <p className="text-sm text-gray-500 mt-1">{stat.change}</p>
                    </div>
                    <div className={`${stat.bgColor} p-3 rounded-lg`}>
                      <Icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common tasks and shortcuts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {quickActions.map((action) => {
                    const Icon = action.icon
                    return (
                      <Link key={action.title} href={action.href}>
                        <div className="p-4 border-2 border-gray-200 rounded-lg hover:border-orange-300 hover:shadow-md transition-all cursor-pointer">
                          <Icon className={`h-8 w-8 ${action.color} mb-2`} />
                          <h3 className="font-semibold text-gray-900">{action.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{action.description}</p>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Charts/Analytics Section */}
            <Card>
              <CardHeader>
                <CardTitle>Donation Trends</CardTitle>
                <CardDescription>Last 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <div className="text-center text-gray-500">
                    <TrendingUp className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                    <p>Chart visualization would go here</p>
                    <p className="text-sm mt-1">(Integrate with Recharts)</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest updates from the system</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                      <div>
                        <p className="text-sm text-gray-900">{activity.message}</p>
                        <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Live Stream</CardTitle>
                <CardDescription>Manage YouTube live streaming</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center h-32 bg-gray-50 rounded-lg mb-4">
                  <Video className="h-12 w-12 text-gray-400" />
                </div>
                <Button className="w-full" variant="outline">
                  Configure Live Stream
                </Button>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>System Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Database</span>
                    <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded">
                      Online
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Payment Gateway</span>
                    <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded">
                      Connected
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Email Service</span>
                    <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded">
                      Active
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
