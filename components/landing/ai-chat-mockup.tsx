'use client'

import { useEffect, useState } from 'react'
import { VortexAura } from './vortex-aura'
import { cn } from '@/lib/utils'

interface Message {
  role: 'user' | 'ai'
  content: string
}

const sampleConversations: Message[][] = [
  [
    { role: 'user', content: "I make decent money but I feel broke every month. What am I missing?" },
    { role: 'ai', content: "This is one of the most common things I hear — and it's rarely about income. Usually it comes down to three things: your money has no destination before it arrives, fixed costs have quietly crept up, and there's no gap between what comes in and what's building your future. Let's figure out which one is hitting you hardest." },
  ],
  [
    { role: 'user', content: "My parents never talked about money. I don't even know where to start." },
    { role: 'ai', content: "Then we start at the beginning — no judgment, no assumed knowledge. Most wealth isn't built with secret strategies. It's built by people who understood a few basics early and acted on them consistently. You're starting that now. That matters more than you think." },
  ],
]

interface AIChatMockupProps {
  mode?: 'interactive' | 'calm'
  conversationIndex?: number
  className?: string
}

export function AIChatMockup({ mode = 'interactive', conversationIndex = 0, className }: AIChatMockupProps) {
  const [displayedMessages, setDisplayedMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const conversation = sampleConversations[conversationIndex % sampleConversations.length]

  useEffect(() => {
    setDisplayedMessages([])
    setIsTyping(false)

    const timeouts: NodeJS.Timeout[] = []

    // Show user message
    timeouts.push(setTimeout(() => {
      setDisplayedMessages([conversation[0]])
    }, 500))

    // Show typing indicator
    timeouts.push(setTimeout(() => {
      setIsTyping(true)
    }, 1200))

    // Show AI response
    timeouts.push(setTimeout(() => {
      setIsTyping(false)
      setDisplayedMessages(conversation)
    }, 2500))

    return () => timeouts.forEach(clearTimeout)
  }, [conversationIndex, conversation])

  return (
    <VortexAura mode={mode} className={cn('w-full max-w-md mx-auto', className)}>
      <div className="glass border border-border/50 rounded-2xl p-4 md:p-6">
        {/* Phone frame header */}
        <div className="flex items-center gap-2 pb-4 border-b border-border/30">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-xs font-bold text-primary-foreground">S</span>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Solid AI</p>
            <p className="text-xs text-muted-foreground">Your financial companion</p>
          </div>
          <div className="ml-auto flex gap-1">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          </div>
        </div>

        {/* Messages */}
        <div className="space-y-4 py-4 min-h-[200px]">
          {displayedMessages.map((message, index) => (
            <div
              key={index}
              className={cn(
                'flex',
                message.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              <div
                className={cn(
                  'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground rounded-br-md'
                    : 'bg-secondary text-secondary-foreground rounded-bl-md'
                )}
              >
                {message.content}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-secondary rounded-2xl rounded-bl-md px-4 py-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input mockup */}
        <div className="pt-4 border-t border-border/30">
          <div className="flex items-center gap-2 bg-input rounded-xl px-4 py-3">
            <span className="text-muted-foreground text-sm">Ask anything about money...</span>
            <div className="ml-auto w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <svg 
                className="w-4 h-4 text-primary" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </VortexAura>
  )
}
