export function ProblemSection() {
  return (
    <section className="relative py-24 px-4">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Section badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border/50 bg-secondary/50">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">The Reality</span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
          You&apos;re not bad with money.
          <br />
          <span className="text-muted-foreground">You were just never taught.</span>
        </h2>

        {/* Pain points */}
        <div className="grid gap-6 md:grid-cols-3 pt-8">
          <div className="glass border border-border/30 rounded-xl p-6 text-left">
            <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-destructive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-foreground mb-2">The Overwhelm</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every finance app assumes you already know the basics. Jargon everywhere. No one explains the &quot;why.&quot;
            </p>
          </div>

          <div className="glass border border-border/30 rounded-xl p-6 text-left">
            <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-destructive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
              </svg>
            </div>
            <h3 className="font-semibold text-foreground mb-2">The Shame</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Asking questions feels embarrassing. Everyone else seems to just &quot;get it.&quot; You feel behind.
            </p>
          </div>

          <div className="glass border border-border/30 rounded-xl p-6 text-left">
            <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-destructive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-foreground mb-2">The Paralysis</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              So many options, so much conflicting advice. You end up doing nothing—and that costs you the most.
            </p>
          </div>
        </div>

        {/* Empathy statement */}
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto pt-6 leading-relaxed text-pretty">
          It&apos;s not your fault. Schools don&apos;t teach this. Parents often don&apos;t either. 
          And the finance industry profits from keeping things complicated.
        </p>
      </div>
    </section>
  )
}
