export function TrustSection() {
  return (
    <section className="relative py-24 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Main trust card */}
        <div className="glass border border-border/30 rounded-2xl p-8 md:p-12 text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
            <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>

          {/* Headline */}
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">
            Education, not advice.
          </h2>

          {/* Description */}
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-8">
            Solid AI helps you understand financial concepts—but we&apos;re not financial advisors. 
            For personal financial decisions, always consult a licensed professional. 
            We&apos;re here to educate and empower, not to replace expert guidance.
          </p>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/30">
              <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span className="text-sm text-muted-foreground">Privacy First</span>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/30">
              <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm text-muted-foreground">No Financial Advice</span>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/30">
              <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm text-muted-foreground">Coming Soon to iOS &amp; Android</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
