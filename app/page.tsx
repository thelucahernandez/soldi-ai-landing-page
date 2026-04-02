import { HeroSection } from '@/components/landing/hero-section'
import { ProblemSection } from '@/components/landing/problem-section'
import { SolutionSection } from '@/components/landing/solution-section'
import { HowItWorksSection } from '@/components/landing/how-it-works-section'
import { PillarsSection } from '@/components/landing/pillars-section'
import { TrustSection } from '@/components/landing/trust-section'
import { PricingSection } from '@/components/landing/pricing-section'
import { FinalCTASection } from '@/components/landing/final-cta-section'
import { FooterSection } from '@/components/landing/footer-section'

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      {/* Noise texture overlay */}
      <div className="noise fixed inset-0 pointer-events-none z-50" />

      {/* Page sections */}
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <HowItWorksSection />
      <PillarsSection />
      <TrustSection />
      <PricingSection />
      <FinalCTASection />
      <FooterSection />
    </main>
  )
}
