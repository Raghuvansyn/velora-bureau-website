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
    <section id="work" ref={containerRef} className="w-full py-24 px-8 md:px-12" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <div
            className="font-mono text-xs mb-6"
            style={{ letterSpacing: '0.35em', color: '#A87B2E' }}
          >
            Selected work
          </div>

          <h2
            className="font-light"
            style={{ fontSize: 'clamp(40px, 6vw, 80px)', lineHeight: 1.2, color: '#1B1B1B' }}
          >
            Brands we&apos;ve moved.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-max">
          {workData.map((item, index) => {
            // Create bento grid layout with varied sizes
            const isWide = index % 3 === 0
            const isDouble = index % 4 === 0
            
            return (
              <div
                key={item.numeral}
                ref={(el) => {
                  if (el) cardsRef.current[index] = el
                }}
                className={`relative p-8 md:p-12 min-h-80 flex flex-col justify-between transition-all duration-500 cursor-pointer group overflow-hidden ${
                  isDouble ? 'md:col-span-2 md:row-span-2 min-h-96' : ''
                } ${isWide ? 'lg:col-span-2' : ''}`}
                style={{
                  backgroundColor: '#F5F3EF',
                  border: '1px solid #E8E5DF',
                  borderRadius: '8px',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#C8A45C'
                  e.currentTarget.style.backgroundColor = '#FAFAF7'
                  e.currentTarget.style.transform = 'translateY(-8px)'
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(200, 164, 92, 0.15)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#E8E5DF'
                  e.currentTarget.style.backgroundColor = '#F5F3EF'
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                {/* Animated gradient background on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: 'linear-gradient(135deg, #C8A45C 0%, #E2C889 100%)',
                  }}
                ></div>

                <div className="relative z-10 font-mono text-sm md:text-base" style={{ color: '#A87B2E', letterSpacing: '0.1em' }}>
                  {item.numeral}
                </div>

                <div
                  className="text-center font-light transition-colors duration-300 relative z-10"
                  style={{ fontSize: 'clamp(24px, 3vw, 42px)', color: '#1B1B1B', lineHeight: 1.3 }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#C8A45C')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#1B1B1B')}
                >
                  {item.label}
                </div>

                <div className="font-mono text-xs md:text-sm relative z-10" style={{ color: '#A87B2E', letterSpacing: '0.05em' }}>
                  {item.tag}
                </div>

                {/* Subtle corner accent */}
                <div
                  className="absolute top-0 right-0 w-px h-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: 'linear-gradient(180deg, #C8A45C 0%, transparent 100%)' }}
                ></div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
