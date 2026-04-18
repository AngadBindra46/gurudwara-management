import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { donor_name, donor_email, donor_phone, amount, donation_type, payment_method, is_anonymous } = body

    // Validate required fields
    if (!donor_name || !donor_email || !amount || !donation_type || !payment_method) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Create donation record
    const { data, error } = await supabase
      .from('donations')
      .insert([
        {
          donor_name,
          donor_email,
          donor_phone,
          amount,
          donation_type,
          payment_method,
          payment_status: 'pending',
          is_anonymous: is_anonymous || false,
        },
      ])
      .select()
      .single()

    if (error) {
      console.error('Error creating donation:', error)
      return NextResponse.json(
        { error: 'Failed to create donation' },
        { status: 500 }
      )
    }

    // Here you would integrate with payment gateway
    // For Razorpay:
    // 1. Create order using Razorpay API
    // 2. Return order_id to frontend
    // 3. Frontend completes payment
    // 4. Webhook updates payment_status

    return NextResponse.json({ success: true, donation: data })
  } catch (error) {
    console.error('Error in donation API:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get donation statistics
    const { data: donations, error } = await supabase
      .from('donations')
      .select('*')
      .eq('payment_status', 'completed')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching donations:', error)
      return NextResponse.json(
        { error: 'Failed to fetch donations' },
        { status: 500 }
      )
    }

    // Calculate statistics
    const totalAmount = donations?.reduce((sum, d) => sum + parseFloat(d.amount.toString()), 0) || 0
    const totalDonations = donations?.length || 0

    return NextResponse.json({
      success: true,
      statistics: {
        totalAmount,
        totalDonations,
        recentDonations: donations?.slice(0, 10),
      },
    })
  } catch (error) {
    console.error('Error in donation statistics API:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
