'use client'

import { useRef } from 'react'
import { cn } from '@/lib/utils'

const pillars = [
  {
    title: 'Saving Basics',
    description: 'Build your foundation with emergency funds and smart saving habits.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    color: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'border-blue-500/30',
  },
  {
    title: 'Getting Out of Debt',
    description: 'Understand debt payoff strategies that actually work.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    color: 'from-emerald-500/20 to-green-500/20',
    borderColor: 'border-emerald-500/30',
  },
  {
    title: 'Investing 101',
    description: 'Demystify stocks, bonds, and index funds—no finance degree required.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    color: 'from-violet-500/20 to-purple-500/20',
    borderColor: 'border-violet-500/30',
  },
  {
    title: 'Financial Freedom',
    description: 'Plan for retirement and long-term wealth building.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    color: 'from-amber-500/20 to-orange-500/20',
    borderColor: 'border-amber-500/30',
  },
  {
    title: 'Portfolio Thinking',
    description: 'Learn to think like an investor with diversification and risk management.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    color: 'from-rose-500/20 to-pink-500/20',
    borderColor: 'border-rose-500/30',
  },
]

export function PillarsSection() {
  const scrollRef = useRef<HTMLDivElement>(null)

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Header */}
      <div className="text-center space-y-4 mb-12 px-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border/50 bg-secondary/50">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Learning Path</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
          From confused to <span className="text-gradient">confident.</span>
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Five pillars to transform your financial understanding.
        </p>
      </div>

      {/* Horizontal scroll container */}
      <div 
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 px-4 snap-x snap-mandatory scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {/* Left spacer for centering on larger screens */}
        <div className="hidden lg:block flex-shrink-0 w-[calc((100vw-1280px)/2)]" />

        {pillars.map((pillar, index) => (
          <div
            key={index}
            className={cn(
              'flex-shrink-0 w-[280px] snap-center',
              'glass border rounded-2xl p-6',
              pillar.borderColor
            )}
          >
            {/* Gradient background */}
            <div className={cn(
              'absolute inset-0 rounded-2xl bg-gradient-to-br opacity-50',
              pillar.color
            )} />

            {/* Content */}
            <div className="relative">
              {/* Step indicator */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-mono text-muted-foreground">0{index + 1}</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-background/50 flex items-center justify-center text-foreground mb-4">
                {pillar.icon}
              </div>

              {/* Text */}
              <h3 className="font-semibold text-foreground mb-2">{pillar.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{pillar.description}</p>
            </div>
          </div>
        ))}

        {/* Right spacer */}
        <div className="hidden lg:block flex-shrink-0 w-[calc((100vw-1280px)/2)]" />
      </div>

      {/* Scroll indicators */}
      <div className="flex justify-center gap-2 mt-6 lg:hidden">
        {pillars.map((_, index) => (
          <div
            key={index}
            className="w-2 h-2 rounded-full bg-border"
          />
        ))}
      </div>
    </section>
  )
}
