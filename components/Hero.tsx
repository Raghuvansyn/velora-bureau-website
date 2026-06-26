'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!contentRef.current) return

    const ctx = gsap.context(() => {
      // Headline fade in and slide up
      if (headlineRef.current) {
        gsap.from(headlineRef.current, {
          y: 40,
          opacity: 0,
          duration: 1.2,
          ease: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
          delay: 0.2,
        })
      }

      // Subtitle fade in
      if (subtitleRef.current) {
        gsap.from(subtitleRef.current, {
          y: 30,
          opacity: 0,
          duration: 1,
          ease: 'power2.out',
          delay: 0.6,
        })
      }

      // CTA button slide in
      if (ctaRef.current) {
        gsap.from(ctaRef.current, {
          y: 20,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          delay: 1,
        })
      }
    })

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-6 md:px-12 overflow-hidden"
      style={{ backgroundColor: '#FAFAF7' }}
    >
      {/* Subtle background gradient accent */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(200, 164, 92, 0.08) 0%, transparent 100%)',
        }}
      ></div>

      <div ref={contentRef} className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Pre-headline */}
        <div
          className="font-mono text-xs mb-8 tracking-widest opacity-60 inline-block"
          style={{ color: '#A87B2E', letterSpacing: '0.2em' }}
        >
          Luxury Creative Studio
        </div>

        {/* Main Headline */}
        <h1
          ref={headlineRef}
          className="font-light text-balance mb-6"
          style={{
            fontSize: 'clamp(48px, 8vw, 96px)',
            lineHeight: 1.15,
            color: '#1B1B1B',
            letterSpacing: '-0.02em',
          }}
        >
          Strategy, Creative,
          <br />
          <span style={{ color: '#C8A45C' }}>Growth.</span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="font-light max-w-2xl mx-auto mb-12"
          style={{
            fontSize: 'clamp(16px, 2vw, 22px)',
            lineHeight: '1.8',
            color: '#666666',
            letterSpacing: '0.01em',
          }}
        >
          The full-stack creative studio for brands that think bigger. We combine luxury positioning, data-driven strategy, and execution at scale.
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <div
            className="font-mono text-sm px-8 py-4 border transition-all duration-500 cursor-pointer"
            style={{
              color: '#FFFFFF',
              backgroundColor: '#1B1B1B',
              borderColor: '#1B1B1B',
              letterSpacing: '0.08em',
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
          </div>
          <div
            className="font-mono text-sm px-8 py-4 border transition-all duration-500 cursor-pointer"
            style={{
              color: '#1B1B1B',
              backgroundColor: 'transparent',
              borderColor: '#1B1B1B',
              letterSpacing: '0.08em',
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
            View work
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 scroll-indicator"
        style={{ color: '#A87B2E' }}
      >
        <div className="font-mono text-xs" style={{ letterSpacing: '0.15em' }}>↓</div>
      </div>
    </section>
  )
}
