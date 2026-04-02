'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface WaitlistFormProps {
  variant?: 'hero' | 'pricing' | 'final'
  className?: string
}

export function WaitlistForm({ variant = 'hero', className }: WaitlistFormProps) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email || !email.includes('@')) {
      setStatus('error')
      setErrorMessage('Please enter a valid email address')
      return
    }

    setStatus('loading')
    setErrorMessage('')

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email,
          // Capture UTM params from URL
          utm_source: new URLSearchParams(window.location.search).get('utm_source'),
          utm_medium: new URLSearchParams(window.location.search).get('utm_medium'),
          utm_campaign: new URLSearchParams(window.location.search).get('utm_campaign'),
          utm_content: new URLSearchParams(window.location.search).get('utm_content'),
          utm_term: new URLSearchParams(window.location.search).get('utm_term'),
          referral_code: new URLSearchParams(window.location.search).get('ref'),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong')
      }

      setStatus('success')
      setEmail('')
    } catch (error) {
      setStatus('error')
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong')
    }
  }

  if (status === 'success') {
    return (
      <div className={cn('text-center', className)}>
        <div className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-accent/10 border border-accent/30">
          <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span className="text-accent font-medium">Check your email to confirm your spot!</span>
        </div>
      </div>
    )
  }

  const isCompact = variant === 'hero'

  return (
    <form onSubmit={handleSubmit} className={cn('w-full', className)}>
      <div className={cn(
        'flex gap-3',
        isCompact ? 'flex-col sm:flex-row' : 'flex-col'
      )}>
        <div className="flex-1">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={cn(
              'h-12 px-4 bg-input border-border/50 text-foreground placeholder:text-muted-foreground',
              'focus:border-primary focus:ring-primary/20',
              status === 'error' && 'border-destructive'
            )}
            disabled={status === 'loading'}
            aria-label="Email address"
          />
          {status === 'error' && errorMessage && (
            <p className="text-sm text-destructive mt-2">{errorMessage}</p>
          )}
        </div>
        <Button
          type="submit"
          size="lg"
          disabled={status === 'loading'}
          className={cn(
            'h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-medium',
            'transition-all duration-200',
            status === 'loading' && 'opacity-70'
          )}
        >
          {status === 'loading' ? (
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Joining...
            </span>
          ) : (
            variant === 'hero' ? 'Get Early Access' : 'Join the Waitlist'
          )}
        </Button>
      </div>
    </form>
  )
}
