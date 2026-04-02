import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const token = searchParams.get('token')

  if (!token) {
    return NextResponse.redirect(new URL('/waitlist/error?reason=missing_token', request.url))
  }

  const supabase = await createClient()

  // Find signup by verification token
  const { data: signup, error } = await supabase
    .from('waitlist_signups')
    .select('id, email, verified')
    .eq('verification_token', token)
    .single()

  if (error || !signup) {
    return NextResponse.redirect(new URL('/waitlist/error?reason=invalid_token', request.url))
  }

  if (signup.verified) {
    // Already verified, redirect to success
    return NextResponse.redirect(new URL('/waitlist/success?already=true', request.url))
  }

  // Mark as verified
  const { error: updateError } = await supabase
    .from('waitlist_signups')
    .update({ 
      verified: true, 
      verified_at: new Date().toISOString() 
    })
    .eq('id', signup.id)

  if (updateError) {
    console.error('Verification update error:', updateError)
    return NextResponse.redirect(new URL('/waitlist/error?reason=update_failed', request.url))
  }

  // Log verification email event
  await supabase
    .from('waitlist_emails')
    .insert({
      signup_id: signup.id,
      email_type: 'verified',
    })

  // Redirect to success page
  return NextResponse.redirect(new URL('/waitlist/success', request.url))
}
