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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {workData.map((item, index) => (
            <div
              key={item.numeral}
              ref={(el) => {
                if (el) cardsRef.current[index] = el
              }}
              className="relative p-12 min-h-80 flex flex-col justify-between transition-all duration-400 cursor-pointer group"
              style={{
                backgroundColor: '#F5F3EF',
                border: '1px solid #E8E5DF',
                borderRadius: '2px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#C8A45C'
                e.currentTarget.style.backgroundColor = '#FAFAF7'
                e.currentTarget.style.transform = 'translateY(-4px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#E8E5DF'
                e.currentTarget.style.backgroundColor = '#F5F3EF'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <div className="font-mono text-xs" style={{ color: '#A87B2E' }}>
                {item.numeral}
              </div>

              <div
                className="text-center font-light transition-colors duration-300"
                style={{ fontSize: 'clamp(22px, 3vw, 36px)', color: '#1B1B1B' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C8A45C')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#1B1B1B')}
              >
                {item.label}
              </div>

              <div className="font-mono text-xs" style={{ color: '#666666' }}>
                {item.tag}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
