'use client'

export default function Footer() {
  return (
    <footer className="w-full bg-background border-t border-border-color">
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-16 md:py-24">
        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 mb-16">
          {/* Left Column - CTA */}
          <div>
            <h3
              className="font-light text-foreground leading-tight text-balance cursor-pointer hover:text-accent transition-colors"
              style={{
                fontSize: 'clamp(52px, 8vw, 120px)',
              }}
            >
              LET&apos;S BUILD SOMETHING REAL.
            </h3>
          </div>

          {/* Right Column - Two Sub-columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
            {/* Contact Column */}
            <div>
              <div
                className="font-mono text-xs text-secondary-text mb-6 tracking-widest"
                style={{ letterSpacing: '0.2em' }}
              >
                NEW BUSINESS
              </div>
              <a
                href="mailto:takemymoney@velorabureau.online"
                className="font-light text-lg text-foreground hover:text-accent transition-colors break-all"
              >
                takemymoney@velorabureau.online
              </a>

              <div
                className="font-mono text-xs text-secondary-text mt-12 mb-6 tracking-widest"
                style={{ letterSpacing: '0.2em' }}
              >
                CAREERS
              </div>
              <a
                href="mailto:iamdyingtowork@velorabureau.online"
                className="font-light text-lg text-foreground hover:text-accent transition-colors break-all"
              >
                iamdyingtowork@velorabureau.online
              </a>
            </div>

            {/* Navigation Column */}
            <div>
              <div
                className="font-mono text-xs text-secondary-text mb-6 tracking-widest"
                style={{ letterSpacing: '0.2em' }}
              >
                NAVIGATE
              </div>
              <nav className="flex flex-col gap-4">
                <a
                  href="#work"
                  className="font-light text-foreground hover:text-accent transition-colors"
                >
                  Work
                </a>
                <a
                  href="#services"
                  className="font-light text-foreground hover:text-accent transition-colors"
                >
                  Services
                </a>
                <a
                  href="#process"
                  className="font-light text-foreground hover:text-accent transition-colors"
                >
                  Process
                </a>
                <a
                  href="#contact"
                  className="font-light text-foreground hover:text-accent transition-colors"
                >
                  Contact
                </a>
              </nav>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="border-t border-border-color pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
          style={{ borderTopColor: 'var(--border-color)' }}
        >
          <div
            className="font-mono text-xs text-secondary-text"
            style={{ letterSpacing: '0.05em' }}
          >
            © 2025 Velora Bureau. All rights reserved.
          </div>
          <div
            className="font-mono text-xs text-secondary-text"
            style={{ letterSpacing: '0.05em' }}
          >
            Luxury Digital Studio
          </div>
        </div>
      </div>
    </footer>
  )
}
