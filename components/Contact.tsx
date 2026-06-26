'use client'

export default function Contact() {
  return (
    <section id="contact" className="w-full py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#FAFAF7' }}>
      <div className="max-w-5xl mx-auto text-center">
        {/* Section Label */}
        <div
          className="font-mono text-xs mb-8 inline-block"
          style={{ letterSpacing: '0.2em', color: '#A87B2E' }}
        >
          Get In Touch
        </div>

        {/* Headline */}
        <h2
          className="font-light mb-8"
          style={{
            fontSize: 'clamp(48px, 7vw, 80px)',
            lineHeight: 1.15,
            color: '#1B1B1B',
            letterSpacing: '-0.01em',
          }}
        >
          Ready to elevate your brand?
        </h2>

        {/* Subtitle */}
        <p
          className="font-light max-w-2xl mx-auto mb-12"
          style={{
            fontSize: '18px',
            lineHeight: '1.8',
            color: '#666666',
          }}
        >
          Tell us about your vision. We'll respond within one business day with initial thoughts and next steps.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="mailto:hello@velorabureau.com?subject=New%20project%20enquiry"
            className="font-mono text-sm px-10 py-4 transition-all duration-300"
            style={{
              letterSpacing: '0.08em',
              color: '#FFFFFF',
              backgroundColor: '#1B1B1B',
              border: '1px solid #1B1B1B',
              borderRadius: '4px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#C8A45C'
              e.currentTarget.style.borderColor = '#C8A45C'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#1B1B1B'
              e.currentTarget.style.borderColor = '#1B1B1B'
            }}
          >
            Start a project
          </a>
          <a
            href="https://calendly.com"
            className="font-mono text-sm px-10 py-4 transition-all duration-300"
            style={{
              letterSpacing: '0.08em',
              color: '#1B1B1B',
              backgroundColor: 'transparent',
              border: '1px solid #1B1B1B',
              borderRadius: '4px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#F5F3EF'
              e.currentTarget.style.color = '#C8A45C'
              e.currentTarget.style.borderColor = '#C8A45C'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.color = '#1B1B1B'
              e.currentTarget.style.borderColor = '#1B1B1B'
            }}
          >
            Schedule a call
          </a>
        </div>
      </div>
    </section>
  )
}
