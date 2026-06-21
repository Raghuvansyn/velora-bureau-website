'use client'

export default function Footer() {
  return (
    <footer className="w-full bg-background border-t border-border-color">
      <div className="max-w-7xl mx-auto px-8 md:px-12 py-20 md:py-32">
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 mb-16">
          {/* Left Column */}
          <div>
            <h3
              className="font-bold text-foreground leading-tight"
              style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}
            >
              Velora Bureau.
            </h3>
            <p
              className="font-light text-secondary-text mt-3"
              style={{ fontSize: '15px', lineHeight: '1.8' }}
            >
              The infrastructure of influence
            </p>
          </div>

          {/* Right Column - Two Sub-columns */}
          <div className="grid grid-cols-2 gap-12">
            {/* Studio */}
            <div>
              <div
                className="font-mono text-xs text-secondary-text mb-5"
                style={{ letterSpacing: '0.3em' }}
              >
                STUDIO
              </div>
              <nav className="flex flex-col gap-3">
                <a href="#work" className="font-light text-sm text-secondary-text hover:text-foreground transition-colors" style={{ lineHeight: 2.2 }}>
                  Work
                </a>
                <a href="#services" className="font-light text-sm text-secondary-text hover:text-foreground transition-colors" style={{ lineHeight: 2.2 }}>
                  Services
                </a>
                <a href="#process" className="font-light text-sm text-secondary-text hover:text-foreground transition-colors" style={{ lineHeight: 2.2 }}>
                  Process
                </a>
                <a href="#contact" className="font-light text-sm text-secondary-text hover:text-foreground transition-colors" style={{ lineHeight: 2.2 }}>
                  Contact
                </a>
              </nav>
            </div>

            {/* Connect */}
            <div>
              <div
                className="font-mono text-xs text-secondary-text mb-5"
                style={{ letterSpacing: '0.3em' }}
              >
                CONNECT
              </div>
              <div className="flex flex-col gap-3">
                <a href="mailto:hello@velorabureau.com" className="font-light text-sm text-secondary-text hover:text-foreground transition-colors">
                  Email
                </a>
                <a href="#" className="font-light text-sm text-secondary-text hover:text-foreground transition-colors">
                  Instagram
                </a>
                <a href="#" className="font-light text-sm text-secondary-text hover:text-foreground transition-colors">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="border-t border-border-color pt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
        >
          <div
            className="font-mono text-xs text-secondary-text"
            style={{ letterSpacing: '0.08em' }}
          >
            © 2025 Velora Bureau · Velora Enterprise
          </div>
          <div
            className="font-mono text-xs text-secondary-text"
            style={{ letterSpacing: '0.08em' }}
          >
            Luxury Creative & Growth Studio
          </div>
        </div>
      </div>
    </footer>
  )
}
