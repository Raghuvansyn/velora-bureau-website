'use client'

import { useState, useEffect } from 'react'
import gsap from 'gsap'

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 100
      setIsScrolled(scrolled)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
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
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: isScrolled ? 'rgba(250, 250, 247, 0.88)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(10px)' : 'none',
        borderBottom: isScrolled ? '1px solid #E8E5DF' : 'none',
      }}
    >
      <div className="flex items-center justify-between px-8 py-5 max-w-full">
        {/* Logo */}
        <a 
          href="#" 
          className="font-bold text-sm transition-colors duration-300"
          style={{ color: '#1B1B1B', letterSpacing: '0.05em' }}
        >
          Velora
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-14 items-center">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-mono text-xs transition-all duration-300 relative"
              style={{ letterSpacing: '0.08em', color: '#666666' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#C8A45C'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#666666'
              }}
            >
              {link.label}
              <span 
                className="absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-400"
                style={{ backgroundColor: '#C8A45C' }}
              ></span>
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="font-mono text-xs px-6 py-3 transition-all duration-300"
            style={{
              letterSpacing: '0.08em',
              color: '#1B1B1B',
              border: '1px solid #E8E5DF',
              borderRadius: '2px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#F5F3EF'
              e.currentTarget.style.borderColor = '#C8A45C'
              e.currentTarget.style.color = '#C8A45C'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.borderColor = '#E8E5DF'
              e.currentTarget.style.color = '#1B1B1B'
            }}
          >
            Let's talk
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 transition-opacity duration-300"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <div className="w-5 h-0.5 transition-all duration-300" style={{ backgroundColor: '#1B1B1B' }}></div>
          <div className="w-5 h-0.5 transition-all duration-300" style={{ backgroundColor: '#1B1B1B' }}></div>
          <div className="w-5 h-0.5 transition-all duration-300" style={{ backgroundColor: '#1B1B1B' }}></div>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden" style={{ backgroundColor: '#FFFFFF', borderTop: '1px solid #E8E5DF' }}>
          <div className="flex flex-col gap-1 p-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-mono text-sm py-3 transition-colors duration-300"
                style={{ color: '#666666' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C8A45C')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#666666')}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="font-mono text-sm px-6 py-3 mt-4 inline-block transition-all duration-300"
              style={{
                color: '#1B1B1B',
                border: '1px solid #E8E5DF',
                borderRadius: '2px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#F5F3EF'
                e.currentTarget.style.borderColor = '#C8A45C'
                e.currentTarget.style.color = '#C8A45C'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
                e.currentTarget.style.borderColor = '#E8E5DF'
                e.currentTarget.style.color = '#1B1B1B'
              }}
            >
              Let's talk
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
