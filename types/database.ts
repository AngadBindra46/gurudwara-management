export interface Event {
  id: string
  title: string
  description: string
  event_type: 'kirtan' | 'path' | 'smagam' | 'langar' | 'class' | 'other'
  start_date: string
  end_date: string
  location: string
  image_url?: string
  max_attendees?: number
  registration_required: boolean
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled'
  created_at: string
  updated_at: string
}

export interface EventRegistration {
  id: string
  event_id: string
  user_id?: string
  name: string
  email: string
  phone: string
  attendees: number
  status: 'registered' | 'attended' | 'cancelled'
  created_at: string
}

export interface Donation {
  id: string
  donor_name: string
  donor_email?: string
  donor_phone?: string
  amount: number
  currency: string
  payment_method: 'razorpay' | 'paypal' | 'cash' | 'cheque'
  payment_status: 'pending' | 'completed' | 'failed' | 'refunded'
  payment_id?: string
  donation_type: 'general' | 'langar' | 'construction' | 'event' | 'other'
  purpose?: string
  is_anonymous: boolean
  receipt_generated: boolean
  receipt_url?: string
  created_at: string
}

export interface Volunteer {
  id: string
  user_id?: string
  name: string
  email: string
  phone: string
  skills: string[]
  availability: string
  status: 'active' | 'inactive'
  created_at: string
}

export interface VolunteerTask {
  id: string
  title: string
  description: string
  task_type: 'langar' | 'cleaning' | 'event_setup' | 'teaching' | 'technical' | 'other'
  date: string
  start_time: string
  end_time: string
  volunteers_needed: number
  assigned_volunteers: string[]
  status: 'open' | 'in_progress' | 'completed' | 'cancelled'
  created_at: string
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'email' | 'sms' | 'both'
  recipients: string[]
  sent_count: number
  failed_count: number
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'failed'
  scheduled_at?: string
  sent_at?: string
  created_at: string
}

export interface User {
  id: string
  email: string
  name: string
  phone?: string
  role: 'admin' | 'volunteer' | 'member'
  created_at: string
}
