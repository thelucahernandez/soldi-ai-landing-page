import Link from 'next/link'
import { Metadata } from 'next'
import { CopyLinkButton } from '@/components/landing/copy-link-button'

export const metadata: Metadata = {
  title: 'Welcome to the Waitlist - Solid AI',
  description: 'You are now on the Solid AI waitlist. We will notify you when we launch.',
}

export default function WaitlistSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ already?: string }>
}) {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-20">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-md w-full text-center space-y-6">
        {/* Success icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-accent/10 border border-accent/30">
          <svg className="w-10 h-10 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Headline */}
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          You&apos;re on the list!
        </h1>

        {/* Description */}
        <p className="text-lg text-muted-foreground leading-relaxed">
          Thanks for joining the Solid AI waitlist. We&apos;ll notify you as soon as we&apos;re ready to help you understand money better.
        </p>

        {/* What's next */}
        <div className="glass border border-border/30 rounded-xl p-6 text-left space-y-4">
          <h2 className="font-semibold text-foreground">What happens next?</h2>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-mono text-primary">1</span>
              <span>We&apos;ll send you occasional updates on our progress</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-mono text-primary">2</span>
              <span>You&apos;ll get early access when we launch</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-mono text-primary">3</span>
              <span>Founding members get locked-in pricing forever</span>
            </li>
          </ul>
        </div>

        {/* Share section */}
        <div className="pt-4 space-y-3">
          <p className="text-sm text-muted-foreground">
            Know someone who could use Solid AI?
          </p>
          <div className="flex items-center justify-center gap-3">
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("I just joined the Solid AI waitlist - finally an AI that teaches money basics without the jargon. Check it out:")}&url=${encodeURIComponent("https://solidai.app")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 text-foreground text-sm font-medium transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              Share on X
            </a>
            <CopyLinkButton />
          </div>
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
