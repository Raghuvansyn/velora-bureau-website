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
    <section id="services" ref={containerRef} className="w-full py-24 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#FAFAF7' }}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <div
            className="font-mono text-xs mb-6 inline-block"
            style={{ letterSpacing: '0.2em', color: '#A87B2E' }}
          >
            Services
          </div>

          <h2
            className="font-light mb-6"
            style={{ fontSize: 'clamp(44px, 7vw, 84px)', lineHeight: 1.15, color: '#1B1B1B', letterSpacing: '-0.01em' }}
          >
            Seven disciplines of excellence.
          </h2>

          <p
            className="font-light max-w-2xl"
            style={{ fontSize: '18px', lineHeight: '1.8', color: '#666666' }}
          >
            From strategy to execution, we offer a complete range of creative services designed to elevate your brand.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {servicesData.map((service, index) => (
            <div
              key={service.index}
              ref={(el) => {
                if (el) rowsRef.current[index] = el
              }}
              className="relative p-8 md:p-10 transition-all duration-500 cursor-pointer group h-full flex flex-col"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E8E5DF',
                borderRadius: '8px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#C8A45C'
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(200, 164, 92, 0.12)'
                e.currentTarget.style.transform = 'translateY(-4px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#E8E5DF'
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              {/* Card Number */}
              <div 
                className="font-mono text-sm font-semibold mb-6 transition-all duration-300" 
                style={{ letterSpacing: '0.12em', color: '#C8A45C' }}
              >
                {service.index}
              </div>

              {/* Service Title */}
              <h3
                className="font-light transition-all duration-300 mb-4"
                style={{
                  fontSize: 'clamp(24px, 3vw, 36px)',
                  color: '#1B1B1B',
                  lineHeight: 1.3,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C8A45C')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#1B1B1B')}
              >
                {service.name}
              </h3>

              {/* Service Description */}
              <p
                className="font-light flex-grow transition-colors duration-300"
                style={{ fontSize: '15px', color: '#666666', lineHeight: '1.8' }}
              >
                {service.description}
              </p>

              {/* Arrow Icon */}
              <div
                className="mt-6 transition-all duration-300 transform group-hover:translate-x-1"
                style={{ fontSize: '20px', color: '#E8E5DF' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C8A45C')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#E8E5DF')}
              >
                →
              </div>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-24 p-12 md:p-16" style={{ backgroundColor: '#1B1B1B', borderRadius: '8px' }}>
          <h3
            className="font-light mb-3"
            style={{ fontSize: 'clamp(32px, 5vw, 48px)', color: '#FFFFFF', letterSpacing: '-0.01em' }}
          >
            One team. One standard.
          </h3>
          <p
            className="font-light"
            style={{ fontSize: '18px', lineHeight: '1.8', color: '#E8E5DF' }}
          >
            Everything in-house means nothing falls between vendors. Full creative ownership, every project.
          </p>
        </div>
      </div>
    </section>
  )
}
