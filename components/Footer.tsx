'use client'

export default function Footer() {
  return (
    <footer className="w-full" style={{ backgroundColor: '#1B1B1B' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-20 md:py-32">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-16 mb-20">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <h3
              className="font-light leading-tight mb-4"
              style={{ fontSize: 'clamp(24px, 3vw, 32px)', color: '#FFFFFF', letterSpacing: '-0.01em' }}
            >
              Velora
            </h3>
            <p
              className="font-light text-sm"
              style={{ fontSize: '14px', lineHeight: '1.8', color: '#A8A8A8' }}
            >
              Strategy, creative, growth.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div
              className="font-mono text-xs mb-6"
              style={{ letterSpacing: '0.2em', color: '#C8A45C' }}
            >
              Studio
            </div>
            <nav className="flex flex-col gap-4">
              <a
                href="#work"
                className="font-light text-sm transition-colors duration-300"
                style={{ color: '#A8A8A8' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C8A45C')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#A8A8A8')}
              >
                Work
              </a>
              <a
                href="#services"
                className="font-light text-sm transition-colors duration-300"
                style={{ color: '#A8A8A8' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C8A45C')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#A8A8A8')}
              >
                Services
              </a>
              <a
                href="#process"
                className="font-light text-sm transition-colors duration-300"
                style={{ color: '#A8A8A8' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C8A45C')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#A8A8A8')}
              >
                Process
              </a>
            </nav>
          </div>

          {/* Connect */}
          <div>
            <div
              className="font-mono text-xs mb-6"
              style={{ letterSpacing: '0.2em', color: '#C8A45C' }}
            >
              Connect
            </div>
            <nav className="flex flex-col gap-4">
              <a
                href="mailto:hello@velorabureau.com"
                className="font-light text-sm transition-colors duration-300"
                style={{ color: '#A8A8A8' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C8A45C')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#A8A8A8')}
              >
                Email
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-light text-sm transition-colors duration-300"
                style={{ color: '#A8A8A8' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C8A45C')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#A8A8A8')}
              >
                Instagram
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-light text-sm transition-colors duration-300"
                style={{ color: '#A8A8A8' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C8A45C')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#A8A8A8')}
              >
                LinkedIn
              </a>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <div
              className="font-mono text-xs mb-6"
              style={{ letterSpacing: '0.2em', color: '#C8A45C' }}
            >
              Legal
            </div>
            <nav className="flex flex-col gap-4">
              <a
                href="#"
                className="font-light text-sm transition-colors duration-300"
                style={{ color: '#A8A8A8' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C8A45C')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#A8A8A8')}
              >
                Privacy
              </a>
              <a
                href="#"
                className="font-light text-sm transition-colors duration-300"
                style={{ color: '#A8A8A8' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C8A45C')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#A8A8A8')}
              >
                Terms
              </a>
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
          style={{ borderTop: '1px solid rgba(200, 164, 92, 0.2)' }}
        >
          <div
            className="font-mono text-xs"
            style={{ letterSpacing: '0.08em', color: '#666666' }}
          >
            © 2025 Velora Bureau
          </div>
          <div
            className="font-mono text-xs"
            style={{ letterSpacing: '0.08em', color: '#666666' }}
          >
            Luxury Creative Studio
          </div>
        </div>
      </div>
    </footer>
  )
}
