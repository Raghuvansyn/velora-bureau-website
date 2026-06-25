'use client'

export default function Footer() {
  return (
    <footer className="w-full" style={{ backgroundColor: '#FAFAF7', borderTop: '1px solid #E8E5DF' }}>
      <div className="max-w-7xl mx-auto px-8 md:px-12 py-20 md:py-32">
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 mb-16">
          {/* Left Column */}
          <div>
            <h3
              className="font-bold leading-tight"
              style={{ fontSize: 'clamp(28px, 4vw, 48px)', color: '#1B1B1B' }}
            >
              Velora Bureau.
            </h3>
            <p
              className="font-light mt-3"
              style={{ fontSize: '15px', lineHeight: '1.8', color: '#666666' }}
            >
              The infrastructure of influence
            </p>
          </div>

          {/* Right Column - Two Sub-columns */}
          <div className="grid grid-cols-2 gap-12">
            {/* Studio */}
            <div>
              <div
                className="font-mono text-xs mb-5"
                style={{ letterSpacing: '0.3em', color: '#A87B2E' }}
              >
                STUDIO
              </div>
              <nav className="flex flex-col gap-3">
                <a href="#work" className="font-light text-sm transition-colors duration-300" style={{ lineHeight: 2.2, color: '#666666' }} onMouseEnter={(e) => e.currentTarget.style.color = '#C8A45C'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
                  Work
                </a>
                <a href="#services" className="font-light text-sm transition-colors duration-300" style={{ lineHeight: 2.2, color: '#666666' }} onMouseEnter={(e) => e.currentTarget.style.color = '#C8A45C'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
                  Services
                </a>
                <a href="#process" className="font-light text-sm transition-colors duration-300" style={{ lineHeight: 2.2, color: '#666666' }} onMouseEnter={(e) => e.currentTarget.style.color = '#C8A45C'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
                  Process
                </a>
                <a href="#contact" className="font-light text-sm transition-colors duration-300" style={{ lineHeight: 2.2, color: '#666666' }} onMouseEnter={(e) => e.currentTarget.style.color = '#C8A45C'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
                  Contact
                </a>
              </nav>
            </div>

            {/* Connect */}
            <div>
              <div
                className="font-mono text-xs mb-5"
                style={{ letterSpacing: '0.3em', color: '#A87B2E' }}
              >
                CONNECT
              </div>
              <div className="flex flex-col gap-3">
                <a href="mailto:hello@velorabureau.com" className="font-light text-sm transition-colors duration-300" style={{ color: '#666666' }} onMouseEnter={(e) => e.currentTarget.style.color = '#C8A45C'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
                  Email
                </a>
                <a href="#" className="font-light text-sm transition-colors duration-300" style={{ color: '#666666' }} onMouseEnter={(e) => e.currentTarget.style.color = '#C8A45C'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
                  Instagram
                </a>
                <a href="#" className="font-light text-sm transition-colors duration-300" style={{ color: '#666666' }} onMouseEnter={(e) => e.currentTarget.style.color = '#C8A45C'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="pt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
          style={{ borderTop: '1px solid #E8E5DF' }}
        >
          <div
            className="font-mono text-xs"
            style={{ letterSpacing: '0.08em', color: '#666666' }}
          >
            © 2025 Velora Bureau · Velora Enterprise
          </div>
          <div
            className="font-mono text-xs"
            style={{ letterSpacing: '0.08em', color: '#666666' }}
          >
            Luxury Creative & Growth Studio
          </div>
        </div>
      </div>
    </footer>
  )
}
