'use client'

import { useState, useEffect } from 'react'

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: isScrolled ? 'rgba(8, 8, 8, 0.92)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
      }}
    >
      <div className="flex items-center justify-between px-8 py-4 max-w-full">
        <div className="font-mono text-xs text-foreground" style={{ letterSpacing: '0.25em' }}>
          VELORA BUREAU.
        </div>

        <div className="hidden md:flex gap-12 items-center">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-mono text-xs transition-colors duration-300"
              style={{ letterSpacing: '0.08em', color: '#5A5A5A' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#F0EDE8')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#5A5A5A')}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="font-mono text-xs px-5 py-2 transition-all duration-300"
            style={{ letterSpacing: '0.08em', color: '#F0EDE8', border: '1px solid #1E1E1E' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#C9A96E'
              e.currentTarget.style.borderColor = '#C9A96E'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#F0EDE8'
              e.currentTarget.style.borderColor = '#1E1E1E'
            }}
          >
            Start a project
          </a>
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <div className="w-5 h-0.5" style={{ backgroundColor: '#F0EDE8' }}></div>
          <div className="w-5 h-0.5" style={{ backgroundColor: '#F0EDE8' }}></div>
          <div className="w-5 h-0.5" style={{ backgroundColor: '#F0EDE8' }}></div>
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden" style={{ backgroundColor: '#080808', borderTop: '1px solid #1E1E1E' }}>
          <div className="flex flex-col gap-1 p-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-mono text-sm py-3 transition-colors"
                style={{ color: '#5A5A5A' }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="font-mono text-sm px-5 py-2 mt-4 inline-block transition-all duration-300"
              style={{ color: '#F0EDE8', border: '1px solid #1E1E1E' }}
            >
              Start a project
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
