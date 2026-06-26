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
        // Scroll-triggered fade in
        gsap.from(row, {
          y: 50,
          opacity: 0,
          scrollTrigger: {
            trigger: row,
            start: 'top 85%',
            markers: false,
          },
          duration: 1,
          delay: index * 0.1,
          ease: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        })

        // Hover animation setup
        row.addEventListener('mouseenter', () => {
          gsap.to(row, {
            x: 8,
            duration: 0.6,
            ease: 'power2.out',
          })
        })

        row.addEventListener('mouseleave', () => {
          gsap.to(row, {
            x: 0,
            duration: 0.6,
            ease: 'power2.out',
          })
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={containerRef} className="w-full py-32 px-8 md:px-16" style={{ backgroundColor: '#FAFAF7' }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-24">
          <div
            className="font-mono text-xs mb-6"
            style={{ letterSpacing: '0.35em', color: '#A87B2E' }}
          >
            What we do
          </div>

          <h2
            className="font-light mb-8"
            style={{ fontSize: 'clamp(40px, 6vw, 80px)', lineHeight: 1.2, color: '#1B1B1B' }}
          >
            Seven disciplines.
            <br />
            One bureau.
          </h2>

          <p
            className="font-light max-w-xl"
            style={{ fontSize: '15px', lineHeight: '1.8', color: '#666666' }}
          >
            Strategy to execution — we own the full creative-to-growth stack so nothing falls between vendors.
          </p>
        </div>

        <div style={{ borderTop: '1px solid #E8E5DF' }}>
          {servicesData.map((service, index) => (
            <div
              key={service.index}
              ref={(el) => {
                if (el) rowsRef.current[index] = el
              }}
              className="relative flex justify-between items-center py-12 px-6 transition-all duration-500 cursor-pointer group overflow-hidden"
              style={{
                borderBottom: '1px solid #E8E5DF',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#F5F3EF'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
              }}
            >
              {/* Animated left border on hover */}
              <div
                className="absolute left-0 top-0 w-1 h-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'linear-gradient(180deg, #C8A45C 0%, transparent 100%)' }}
              ></div>

              <div className="flex items-start gap-6 flex-1 relative z-10">
                <div 
                  className="font-mono text-xs font-semibold transition-all duration-300" 
                  style={{ letterSpacing: '0.12em', color: '#A87B2E' }}
                >
                  {service.index}
                </div>
                <div className="flex-1">
                  <h3
                    className="font-light transition-all duration-300"
                    style={{
                      fontSize: 'clamp(28px, 4vw, 52px)',
                      color: '#1B1B1B',
                      lineHeight: 1.2,
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#C8A45C')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#1B1B1B')}
                  >
                    {service.name}
                  </h3>
                  <p
                    className="font-light mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 max-w-lg"
                    style={{ fontSize: '13px', color: '#666666', lineHeight: '1.6' }}
                  >
                    {service.description}
                  </p>
                </div>
              </div>
              <div
                className="flex-shrink-0 transition-all duration-300 transform group-hover:translate-x-2"
                style={{ fontSize: '24px', color: '#E8E5DF' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C8A45C')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#E8E5DF')}
              >
                →
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-14" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E8E5DF' }}>
          <h3
            className="font-light mb-4"
            style={{ fontSize: 'clamp(28px, 4vw, 52px)', color: '#1B1B1B' }}
          >
            Everything, in-house.
          </h3>
          <p
            className="font-light"
            style={{ fontSize: '15px', lineHeight: '1.8', color: '#666666' }}
          >
            One team, one standard, one invoice.
          </p>
        </div>
      </div>
    </section>
  )
}
