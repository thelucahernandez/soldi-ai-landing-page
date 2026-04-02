'use client'

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

// Custom analytics events
export const trackEvent = (eventName: string, properties?: Record<string, unknown>) => {
  // Track with Vercel Analytics (already included via @vercel/analytics)
  if (typeof window !== 'undefined' && (window as unknown as { va?: (event: string, properties?: Record<string, unknown>) => void }).va) {
    (window as unknown as { va: (event: string, properties?: Record<string, unknown>) => void }).va(eventName, properties)
  }

  // Console log in development
  if (process.env.NODE_ENV === 'development') {
    console.log('[Analytics]', eventName, properties)
  }
}

// Track waitlist signup
export const trackWaitlistSignup = (source: string) => {
  trackEvent('waitlist_signup', { source })
}

// Track CTA clicks
export const trackCTAClick = (location: string) => {
  trackEvent('cta_click', { location })
}

// Track section views
export const trackSectionView = (sectionName: string) => {
  trackEvent('section_view', { section: sectionName })
}

// UTM parameter storage
export const storeUTMParams = () => {
  if (typeof window === 'undefined') return

  const params = new URLSearchParams(window.location.search)
  const utmParams = {
    utm_source: params.get('utm_source'),
    utm_medium: params.get('utm_medium'),
    utm_campaign: params.get('utm_campaign'),
    utm_content: params.get('utm_content'),
    utm_term: params.get('utm_term'),
    ref: params.get('ref'),
  }

  // Only store if we have at least one UTM param
  const hasUTM = Object.values(utmParams).some(v => v !== null)
  if (hasUTM) {
    sessionStorage.setItem('solid_ai_utm', JSON.stringify(utmParams))
  }
}

// Get stored UTM params
export const getStoredUTMParams = () => {
  if (typeof window === 'undefined') return {}

  try {
    const stored = sessionStorage.getItem('solid_ai_utm')
    return stored ? JSON.parse(stored) : {}
  } catch {
    return {}
  }
}

// Analytics provider component
export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // Store UTM params on initial load
  useEffect(() => {
    storeUTMParams()
  }, [])

  // Track page views
  useEffect(() => {
    trackEvent('page_view', { 
      path: pathname,
      referrer: document.referrer || 'direct',
    })
  }, [pathname])

  // Track scroll depth
  useEffect(() => {
    let maxScroll = 0
    const thresholds = [25, 50, 75, 100]
    const trackedThresholds = new Set<number>()

    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = Math.round((window.scrollY / scrollHeight) * 100)

      if (scrollPercent > maxScroll) {
        maxScroll = scrollPercent

        for (const threshold of thresholds) {
          if (scrollPercent >= threshold && !trackedThresholds.has(threshold)) {
            trackedThresholds.add(threshold)
            trackEvent('scroll_depth', { depth: threshold, path: pathname })
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [pathname])

  return <>{children}</>
}
