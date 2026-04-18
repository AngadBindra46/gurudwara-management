import { createClient } from '@/lib/supabase/server'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CalendarDays, MapPin, Users, Clock } from 'lucide-react'
import Link from 'next/link'
import { format } from 'date-fns'
import type { Event } from '@/types/database'

export const revalidate = 60 // Revalidate every 60 seconds

async function getEvents() {
  const supabase = await createClient()

  const { data: events, error } = await supabase
    .from('events')
    .select('*')
    .in('status', ['upcoming', 'ongoing'])
    .order('start_date', { ascending: true })

  if (error) {
    console.error('Error fetching events:', error)
    return []
  }

  return events as Event[]
}

export default async function EventsPage() {
  const events = await getEvents()

  const getEventTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      kirtan: 'bg-purple-100 text-purple-800',
      path: 'bg-blue-100 text-blue-800',
      smagam: 'bg-orange-100 text-orange-800',
      langar: 'bg-green-100 text-green-800',
      class: 'bg-yellow-100 text-yellow-800',
      other: 'bg-gray-100 text-gray-800',
    }
    return colors[type] || colors.other
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Upcoming Events & Programs
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join us for kirtan, path, smagam, and other spiritual programs
          </p>
        </div>

        {/* Events Grid */}
        {events.length === 0 ? (
          <div className="text-center py-12">
            <CalendarDays className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No upcoming events</h3>
            <p className="text-gray-500">Check back soon for new programs and events.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <Card key={event.id} className="hover:shadow-lg transition-shadow">
                {event.image_url && (
                  <div className="h-48 w-full overflow-hidden rounded-t-lg">
                    <img
                      src={event.image_url}
                      alt={event.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${getEventTypeColor(
                        event.event_type
                      )}`}
                    >
                      {event.event_type.toUpperCase()}
                    </span>
                    {event.registration_required && (
                      <span className="text-xs text-orange-600 font-semibold">
                        Registration Required
                      </span>
                    )}
                  </div>
                  <CardTitle>{event.title}</CardTitle>
                  <CardDescription className="line-clamp-2">
                    {event.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <CalendarDays className="mr-2 h-4 w-4" />
                    {format(new Date(event.start_date), 'PPP')}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="mr-2 h-4 w-4" />
                    {format(new Date(event.start_date), 'p')} -{' '}
                    {format(new Date(event.end_date), 'p')}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="mr-2 h-4 w-4" />
                    {event.location}
                  </div>
                  {event.max_attendees && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="mr-2 h-4 w-4" />
                      Max {event.max_attendees} attendees
                    </div>
                  )}
                </CardContent>
                <CardFooter>
                  <Link href={`/events/${event.id}`} className="w-full">
                    <Button className="w-full">
                      {event.registration_required ? 'Register Now' : 'View Details'}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
