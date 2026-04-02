import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Something went wrong - Solid AI',
  description: 'There was an issue with your waitlist verification.',
}

const errorMessages: Record<string, { title: string; description: string }> = {
  missing_token: {
    title: 'Missing verification link',
    description: 'It looks like the verification link is incomplete. Please check your email and try again.',
  },
  invalid_token: {
    title: 'Invalid verification link',
    description: 'This verification link is invalid or has expired. Please try signing up again.',
  },
  update_failed: {
    title: 'Verification failed',
    description: 'We couldn\'t verify your email. Please try again or contact support.',
  },
  default: {
    title: 'Something went wrong',
    description: 'An unexpected error occurred. Please try again.',
  },
}

export default async function WaitlistErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string }>
}) {
  const params = await searchParams
  const reason = params.reason || 'default'
  const error = errorMessages[reason] || errorMessages.default

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-20">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-destructive/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-md w-full text-center space-y-6">
        {/* Error icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-destructive/10 border border-destructive/30">
          <svg className="w-10 h-10 text-destructive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>

        {/* Headline */}
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          {error.title}
        </h1>

        {/* Description */}
        <p className="text-lg text-muted-foreground leading-relaxed">
          {error.description}
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-colors"
          >
            Try Again
          </Link>
          <a
            href="mailto:support@solidai.app"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground font-medium transition-colors"
          >
            Contact Support
          </a>
        </div>

        {/* Back home */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to homepage
        </Link>
      </div>
    </main>
  )
}
