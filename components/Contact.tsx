'use client'

export default function Contact() {
  return (
    <section id="contact" className="w-full bg-background py-20 px-8 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="font-light text-foreground" style={{ fontSize: 'clamp(36px, 5vw, 72px)', lineHeight: 1.2 }}>
            Ready to engineer your
            <br />
            <span className="font-bold italic text-accent">next chapter?</span>
          </h2>

          <p className="font-light text-secondary-text mt-6" style={{ fontSize: '15px', lineHeight: '1.8' }}>
            Tell us about your brand — we reply within one business day.
          </p>

          <a
            href="mailto:hello@velorabureau.com?subject=New%20project%20enquiry"
            className="inline-block font-mono text-xs border border-accent text-accent hover:bg-accent hover:text-background px-10 py-4 mt-12 transition-all duration-300"
            style={{ letterSpacing: '0.08em' }}
          >
            Start a project →
          </a>
        </div>
      </div>
    </section>
  )
}
