import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      email, 
      name, 
      pain_point,
      utm_source, 
      utm_medium, 
      utm_campaign, 
      utm_content, 
      utm_term,
      referral_code 
    } = body

    // Validate email
    if (!email || typeof email !== 'string') {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Check if email already exists
    const { data: existing } = await supabase
      .from('waitlist_signups')
      .select('id, verified')
      .eq('email', email.toLowerCase().trim())
      .single()

    if (existing) {
      if (existing.verified) {
        return NextResponse.json(
          { error: 'This email is already on the waitlist!' },
          { status: 400 }
        )
      } else {
        // Resend verification email
        return NextResponse.json({
          success: true,
          message: 'Check your email to verify your spot on the waitlist!',
          resent: true
        })
      }
    }

    // Look up referrer by referral code
    let referred_by: string | null = null
    if (referral_code) {
      const { data: referrer } = await supabase
        .from('waitlist_signups')
        .select('id')
        .eq('referral_code', referral_code)
        .single()
      
      if (referrer) {
        referred_by = referrer.id
      }
    }

    // Get client info
    const ip_address = request.headers.get('x-forwarded-for')?.split(',')[0] || 
                       request.headers.get('x-real-ip') || 
                       'unknown'
    const user_agent = request.headers.get('user-agent') || 'unknown'

    // Insert new signup
    const { data: signup, error } = await supabase
      .from('waitlist_signups')
      .insert({
        email: email.toLowerCase().trim(),
        name: name?.trim() || null,
        pain_point: pain_point?.trim() || null,
        utm_source: utm_source || null,
        utm_medium: utm_medium || null,
        utm_campaign: utm_campaign || null,
        utm_content: utm_content || null,
        utm_term: utm_term || null,
        referred_by,
        ip_address,
        user_agent,
      })
      .select('id, verification_token, referral_code')
      .single()

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { error: 'Failed to join waitlist. Please try again.' },
        { status: 500 }
      )
    }

    // TODO: Send verification email via Resend
    // For now, we'll auto-verify for MVP
    // In production, you would:
    // 1. Send email with verification link
    // 2. User clicks link which hits /api/waitlist/verify endpoint
    // 3. That endpoint marks verified=true

    // Auto-verify for MVP (remove this in production)
    await supabase
      .from('waitlist_signups')
      .update({ verified: true, verified_at: new Date().toISOString() })
      .eq('id', signup.id)

    // Log email sent (for tracking)
    await supabase
      .from('waitlist_emails')
      .insert({
        signup_id: signup.id,
        email_type: 'confirmation',
      })

    return NextResponse.json({
      success: true,
      message: 'Welcome to the Solid AI waitlist!',
      referral_code: signup.referral_code,
    })

  } catch (error) {
    console.error('Waitlist API error:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    )
  }
}

// GET endpoint to check waitlist stats (for admin)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const token = searchParams.get('token')

  // Simple admin token check (in production, use proper auth)
  if (token !== process.env.ADMIN_TOKEN) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = await createClient()

  const { count: totalSignups } = await supabase
    .from('waitlist_signups')
    .select('*', { count: 'exact', head: true })

  const { count: verifiedSignups } = await supabase
    .from('waitlist_signups')
    .select('*', { count: 'exact', head: true })
    .eq('verified', true)

  const { data: recentSignups } = await supabase
    .from('waitlist_signups')
    .select('email, created_at, verified, utm_source')
    .order('created_at', { ascending: false })
    .limit(10)

  return NextResponse.json({
    total: totalSignups || 0,
    verified: verifiedSignups || 0,
    recent: recentSignups || [],
  })
}
