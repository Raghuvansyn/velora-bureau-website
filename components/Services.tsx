'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const servicesData = [
  {
    index: '01',
    name: 'UGC',
    description: 'Creator-led content that feels native and converts — at scale, on every platform.',
  },
  {
    index: '02',
    name: 'Ads Content',
    description: 'Scroll-stopping performance creative built to win the feed and the auction.',
  },
  {
    index: '03',
    name: 'Content Production',
    description: 'Photo, video, film — premium production, fast turnaround, brand-true.',
  },
  {
    index: '04',
    name: 'Website Development',
    description: 'Fast, beautiful, conversion-engineered sites — design to deploy.',
  },
  {
    index: '05',
    name: 'Branding',
    description: 'Identity, voice and system — a brand world that earns premium.',
  },
  {
    index: '06',
    name: 'Influencer Marketing',
    description: 'The right creators, real reach, measured outcomes — not vanity.',
  },
  {
    index: '07',
    name: 'Experiential Marketing',
    description: 'Events & activations that turn audiences into stories worth sharing.',
  },
]

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null)
  const rowsRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      rowsRef.current.forEach((row, index) => {
        gsap.from(row, {
          y: 40,
          opacity: 0,
          scrollTrigger: {
            trigger: row,
            start: 'top 85%',
            markers: false,
          },
          duration: 0.8,
          delay: index * 0.08,
          ease: 'power4.out',
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={containerRef} className="w-full py-20 px-8 md:px-12" style={{ backgroundColor: '#080808' }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <div
            className="font-mono text-xs mb-6"
            style={{ letterSpacing: '0.35em', color: '#C9A96E' }}
          >
            What we do
          </div>

          <h2
            className="font-light mb-8"
            style={{ fontSize: 'clamp(40px, 6vw, 80px)', lineHeight: 1.2, color: '#F0EDE8' }}
          >
            Seven disciplines.
            <br />
            One bureau.
          </h2>

          <p
            className="font-light max-w-xl"
            style={{ fontSize: '15px', lineHeight: '1.8', color: '#5A5A5A' }}
          >
            Strategy to execution — we own the full creative-to-growth stack so nothing falls between vendors.
          </p>
        </div>

        <div style={{ borderTop: '1px solid #1E1E1E' }}>
          {servicesData.map((service, index) => (
            <div
              key={service.index}
              ref={(el) => {
                if (el) rowsRef.current[index] = el
              }}
              className="flex justify-between items-center py-7 transition-colors duration-300 cursor-pointer group"
              style={{
                borderBottom: '1px solid #1E1E1E',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#0A0A0A'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
              }}
            >
              <div className="flex items-start gap-8">
                <div className="font-mono text-xs" style={{ letterSpacing: '0.08em', color: '#5A5A5A' }}>
                  {service.index}
                </div>
                <h3
                  className="font-light transition-colors duration-300"
                  style={{
                    fontSize: 'clamp(28px, 4vw, 52px)',
                    color: '#F0EDE8',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#C9A96E')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#F0EDE8')}
                >
                  {service.name}
                </h3>
              </div>
              <div
                className="transition-colors duration-300"
                style={{ fontSize: '20px', color: '#1E1E1E' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C9A96E')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#1E1E1E')}
              >
                →
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-12" style={{ backgroundColor: '#0F0F0F', border: '1px solid #1E1E1E' }}>
          <h3
            className="font-light mb-4"
            style={{ fontSize: 'clamp(28px, 4vw, 52px)', color: '#F0EDE8' }}
          >
            Everything, in-house.
          </h3>
          <p
            className="font-light"
            style={{ fontSize: '15px', lineHeight: '1.8', color: '#5A5A5A' }}
          >
            One team, one standard, one invoice.
          </p>
        </div>
      </div>
    </section>
  )
}
