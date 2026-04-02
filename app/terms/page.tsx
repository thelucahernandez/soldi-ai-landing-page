import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service - Solid AI',
  description: 'Solid AI Terms of Service - Terms and conditions for using our services.',
}

export default function TermsPage() {
  return (
    <main className="min-h-screen px-4 py-20">
      <div className="max-w-3xl mx-auto">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to homepage
        </Link>

        <article className="prose prose-invert prose-lg max-w-none">
          <h1>Terms of Service</h1>
          <p className="lead">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>

          <h2>Agreement to Terms</h2>
          <p>
            By accessing or using Solid AI&apos;s website and services, you agree to be bound by these 
            Terms of Service. If you disagree with any part of these terms, you may not access our services.
          </p>

          <h2>Educational Content Disclaimer</h2>
          <p>
            <strong>Solid AI provides educational content only.</strong> We are not financial advisors, 
            and nothing on this website or in our services constitutes financial advice. All information 
            is provided for general educational purposes.
          </p>
          <p>
            Before making any financial decisions, you should consult with a qualified financial advisor 
            or professional who can consider your individual circumstances.
          </p>

          <h2>Use of Services</h2>
          <p>You agree to:</p>
          <ul>
            <li>Provide accurate information when signing up</li>
            <li>Use our services only for lawful purposes</li>
            <li>Not attempt to gain unauthorized access to our systems</li>
            <li>Not use our services to harm others</li>
          </ul>

          <h2>Intellectual Property</h2>
          <p>
            All content, features, and functionality of our website and services are owned by Solid AI 
            and are protected by copyright, trademark, and other intellectual property laws.
          </p>

          <h2>Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, Solid AI shall not be liable for any indirect, 
            incidental, special, consequential, or punitive damages, or any loss of profits or revenues, 
            whether incurred directly or indirectly.
          </p>

          <h2>Changes to Terms</h2>
          <p>
            We reserve the right to modify these terms at any time. We will notify users of any material 
            changes by updating the &quot;Last updated&quot; date.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have questions about these Terms of Service, please contact us at{' '}
            <a href="mailto:legal@solidai.app">legal@solidai.app</a>.
          </p>
        </article>
      </div>
    </main>
  )
}
