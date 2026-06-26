'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const workData = [
  { numeral: 'I', label: 'Coming soon', tag: 'Case study · UGC + Ads' },
  { numeral: 'II', label: 'Coming soon', tag: 'Case study · Branding' },
  { numeral: 'III', label: 'Coming soon', tag: 'Case study · Experiential' },
  { numeral: 'IV', label: 'Coming soon', tag: 'Case study · Influencer' },
]

export default function Work() {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, index) => {
        gsap.from(card, {
          y: 60,
          opacity: 0,
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            markers: false,
          },
          duration: 1,
          delay: index * 0.12,
          ease: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="work" ref={containerRef} className="w-full py-24 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#FAFAF7' }}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <div
            className="font-mono text-xs mb-6 inline-block"
            style={{ letterSpacing: '0.2em', color: '#A87B2E' }}
          >
            Portfolio
          </div>

          <h2
            className="font-light mb-6"
            style={{ fontSize: 'clamp(44px, 7vw, 84px)', lineHeight: 1.15, color: '#1B1B1B', letterSpacing: '-0.01em' }}
          >
            Brands we&apos;ve built.
          </h2>

          <p
            className="font-light max-w-2xl"
            style={{ fontSize: '18px', lineHeight: '1.8', color: '#666666' }}
          >
            From strategy through execution, these are the projects we&apos;re proudest of.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 auto-rows-max">
          {workData.map((item, index) => {
            // Create varied bento grid layout
            const isWide = index === 0
            const isTall = index === 1
            
            return (
              <div
                key={item.numeral}
                ref={(el) => {
                  if (el) cardsRef.current[index] = el
                }}
                className={`relative p-12 transition-all duration-500 cursor-pointer group overflow-hidden flex flex-col justify-between min-h-80 ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : ''
                } ${isTall ? 'md:row-span-2' : ''}`}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E8E5DF',
                  borderRadius: '8px',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#C8A45C'
                  e.currentTarget.style.boxShadow = '0 24px 48px rgba(200, 164, 92, 0.15)'
                  e.currentTarget.style.transform = 'translateY(-8px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#E8E5DF'
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                {/* Background gradient accent */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: 'linear-gradient(135deg, #C8A45C 0%, #E2C889 100%)',
                  }}
                ></div>

                {/* Case Number */}
                <div className="relative z-10 font-mono text-sm font-semibold" style={{ color: '#C8A45C', letterSpacing: '0.12em' }}>
                  {item.numeral}
                </div>

                {/* Case Title */}
                <div
                  className="font-light transition-colors duration-300 relative z-10 flex-grow flex items-center"
                  style={{ fontSize: 'clamp(28px, 4vw, 48px)', color: '#1B1B1B', lineHeight: 1.3, letterSpacing: '-0.01em' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#C8A45C')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#1B1B1B')}
                >
                  {item.label}
                </div>

                {/* Case Tag */}
                <div className="font-mono text-xs relative z-10" style={{ color: '#999999', letterSpacing: '0.08em' }}>
                  {item.tag}
                </div>

                {/* Corner accent */}
                <div
                  className="absolute top-0 right-0 w-px h-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: 'linear-gradient(180deg, #C8A45C 0%, transparent 100%)' }}
                ></div>
              </div>
            )
          })}
        </div>

        {/* View All CTA */}
        <div className="mt-24 flex items-center justify-center">
          <a
            href="#contact"
            className="font-mono text-sm px-10 py-4 transition-all duration-300"
            style={{
              letterSpacing: '0.08em',
              color: '#1B1B1B',
              backgroundColor: 'transparent',
              border: '1px solid #1B1B1B',
              borderRadius: '4px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#1B1B1B'
              e.currentTarget.style.color = '#C8A45C'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.color = '#1B1B1B'
            }}
          >
            Explore our work
          </a>
        </div>
      </div>
    </section>
  )
}
