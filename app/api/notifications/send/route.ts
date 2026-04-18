import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, message, type, recipients } = body

    // Validate required fields
    if (!title || !message || !type || !recipients || recipients.length === 0) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Check if user is admin
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single()

    if (userError || userData?.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    // Create notification record
    const { data: notification, error } = await supabase
      .from('notifications')
      .insert([
        {
          title,
          message,
          type,
          recipients,
          status: 'sending',
        },
      ])
      .select()
      .single()

    if (error) {
      console.error('Error creating notification:', error)
      return NextResponse.json(
        { error: 'Failed to create notification' },
        { status: 500 }
      )
    }

    // Send emails/SMS in background
    // This would typically be done via a queue or background job
    let sentCount = 0
    let failedCount = 0

    if (type === 'email' || type === 'both') {
      // Example using Resend API
      // const resend = new Resend(process.env.RESEND_API_KEY)
      // for (const recipient of recipients) {
      //   try {
      //     await resend.emails.send({
      //       from: 'Gurudwara <notifications@yourgurudwara.org>',
      //       to: recipient,
      //       subject: title,
      //       html: message,
      //     })
      //     sentCount++
      //   } catch (error) {
      //     failedCount++
      //   }
      // }

      // For now, simulate success
      sentCount = recipients.length
    }

    if (type === 'sms' || type === 'both') {
      // Example using Twilio API
      // const twilio = require('twilio')
      // const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
      // for (const recipient of recipients) {
      //   try {
      //     await client.messages.create({
      //       body: message,
      //       from: process.env.TWILIO_PHONE_NUMBER,
      //       to: recipient,
      //     })
      //   } catch (error) {
      //     console.error('SMS error:', error)
      //   }
      // }
    }

    // Update notification status
    await supabase
      .from('notifications')
      .update({
        status: 'sent',
        sent_count: sentCount,
        failed_count: failedCount,
        sent_at: new Date().toISOString(),
      })
      .eq('id', notification.id)

    return NextResponse.json({
      success: true,
      notification: {
        ...notification,
        sent_count: sentCount,
        failed_count: failedCount,
      },
    })
  } catch (error) {
    console.error('Error in notification API:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
