import { WaitlistForm } from './waitlist-form'

export function FinalCTASection() {
  return (
    <section className="relative py-32 px-4 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-2xl mx-auto relative text-center space-y-8">
        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
          Ready to finally
          <br />
          <span className="text-gradient">understand money?</span>
        </h2>

        {/* Subheadline */}
        <p className="text-lg text-muted-foreground max-w-md mx-auto">
          Join the waitlist. No spam. Just early access to financial clarity.
        </p>

        {/* Form */}
        <div className="pt-4">
          <WaitlistForm variant="final" />
        </div>

        {/* Privacy note */}
        <p className="text-xs text-muted-foreground">
          We respect your privacy. Unsubscribe anytime.
        </p>
      </div>
    </section>
  )
}
