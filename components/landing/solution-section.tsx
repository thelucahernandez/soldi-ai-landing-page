'use client'

import { AIChatMockup } from './ai-chat-mockup'

export function SolutionSection() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />
      
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left - Chat mockup */}
          <div className="flex-1 w-full max-w-md lg:max-w-none order-2 lg:order-1">
            <AIChatMockup mode="calm" conversationIndex={1} />
          </div>

          {/* Right - Content */}
          <div className="flex-1 text-center lg:text-left space-y-6 order-1 lg:order-2">
            {/* Section badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5">
              <span className="text-xs font-medium text-primary uppercase tracking-wider">The Solution</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
              Meet your financial
              <br />
              <span className="text-gradient">clarity companion.</span>
            </h2>

            {/* Description */}
            <p className="text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 leading-relaxed text-pretty">
              Solid AI is an AI-powered guide that answers your real questions in plain English. 
              No judgment. No jargon. Just understanding.
            </p>

            {/* Benefits */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-foreground">Ask anything, anytime</h3>
                  <p className="text-sm text-muted-foreground">No question is too basic. No judgment, ever.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-foreground">Plain English explanations</h3>
                  <p className="text-sm text-muted-foreground">Complex concepts broken down simply.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-foreground">Learn at your pace</h3>
                  <p className="text-sm text-muted-foreground">Build confidence one conversation at a time.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
