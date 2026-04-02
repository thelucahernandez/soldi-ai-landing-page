'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface VortexAuraProps {
  mode?: 'interactive' | 'calm'
  className?: string
  children?: React.ReactNode
}

export function VortexAura({ mode = 'interactive', className, children }: VortexAuraProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 })

  useEffect(() => {
    if (mode !== 'interactive') return

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width
      const y = (e.clientY - rect.top) / rect.height
      setMousePosition({ x, y })
    }

    const container = containerRef.current
    container?.addEventListener('mousemove', handleMouseMove)
    return () => container?.removeEventListener('mousemove', handleMouseMove)
  }, [mode])

  const isCalm = mode === 'calm'

  return (
    <div 
      ref={containerRef}
      className={cn(
        'relative overflow-hidden rounded-2xl',
        className
      )}
    >
      {/* Outer glow ring */}
      <div 
        className={cn(
          'absolute inset-0 rounded-2xl',
          isCalm ? 'animate-pulse-slow' : 'animate-glow'
        )}
        style={{
          background: `radial-gradient(ellipse at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, oklch(0.85 0.18 195 / 0.15) 0%, transparent 70%)`,
        }}
      />
      
      {/* Vortex rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div 
          className={cn(
            'absolute w-[120%] h-[120%] rounded-full border border-primary/20',
            isCalm ? 'animate-vortex-slow' : 'animate-vortex'
          )}
          style={{
            transform: isCalm 
              ? undefined 
              : `translate(${(mousePosition.x - 0.5) * 10}px, ${(mousePosition.y - 0.5) * 10}px)`,
          }}
        />
        <div 
          className={cn(
            'absolute w-[100%] h-[100%] rounded-full border border-primary/30',
            isCalm ? 'animate-vortex-slow' : 'animate-vortex'
          )}
          style={{
            animationDelay: '-2s',
            animationDirection: 'reverse',
            transform: isCalm 
              ? undefined 
              : `translate(${(mousePosition.x - 0.5) * -5}px, ${(mousePosition.y - 0.5) * -5}px)`,
          }}
        />
        <div 
          className={cn(
            'absolute w-[80%] h-[80%] rounded-full border border-accent/20',
            isCalm ? 'animate-vortex-slow' : 'animate-vortex'
          )}
          style={{
            animationDelay: '-4s',
            transform: isCalm 
              ? undefined 
              : `translate(${(mousePosition.x - 0.5) * 8}px, ${(mousePosition.y - 0.5) * 8}px)`,
          }}
        />
      </div>

      {/* Inner glow */}
      <div 
        className="absolute inset-0 rounded-2xl"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, oklch(0.75 0.22 145 / 0.08) 0%, transparent 50%)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
