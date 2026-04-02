'use client'

import { AIChatMockup } from './ai-chat-mockup'
import { WaitlistForm } from './waitlist-form'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />

      {/* Ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left content */}
          <div className="flex-1 text-center lg:text-left space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm text-muted-foreground">Built for everyone who wasn&apos;t taught this</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
              <span className="text-foreground">The financial clarity</span>
              <br />
              <span className="text-gradient">your family deserves.</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed text-pretty">
              Most people were never taught how money really works. Solid AI closes that gap — personalized, conversational, and built around your life and your family&apos;s future.
            </p>

            {/* CTA */}
            <div className="pt-4">
              <WaitlistForm variant="hero" />
            </div>

            {/* Social proof placeholder */}
            <p className="text-sm text-muted-foreground">
              Joined by 2,000+ people taking control of their financial future
            </p>
          </div>

          {/* Right content - AI Chat Mockup */}
          <div className="flex-1 w-full max-w-md lg:max-w-none">
            <AIChatMockup mode="interactive" conversationIndex={0} />
          </div>
        </div>
      </div>
    </section>
  )
}
