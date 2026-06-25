'use client'

export default function Contact() {
  return (
    <section id="contact" className="w-full py-24 px-8 md:px-12" style={{ backgroundColor: '#F5F3EF' }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="font-light" style={{ fontSize: 'clamp(36px, 5vw, 72px)', lineHeight: 1.2, color: '#1B1B1B' }}>
            Ready to engineer your
            <br />
            <span className="font-bold italic" style={{ color: '#C8A45C' }}>next chapter?</span>
          </h2>

          <p className="font-light mt-6" style={{ fontSize: '15px', lineHeight: '1.8', color: '#666666' }}>
            Tell us about your brand — we reply within one business day.
          </p>

          <a
            href="mailto:hello@velorabureau.com?subject=New%20project%20enquiry"
            className="inline-block font-mono text-xs px-10 py-4 mt-12 transition-all duration-300"
            style={{
              letterSpacing: '0.08em',
              color: '#1B1B1B',
              border: '1px solid #E8E5DF',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#FAFAF7'
              e.currentTarget.style.borderColor = '#C8A45C'
              e.currentTarget.style.color = '#C8A45C'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.borderColor = '#E8E5DF'
              e.currentTarget.style.color = '#1B1B1B'
            }}
          >
            Start a project →
          </a>
        </div>
      </div>
    </section>
  )
}
