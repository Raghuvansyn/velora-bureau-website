'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const steps = [
  {
    number: '01',
    title: 'DISCOVERY',
    description: 'We map your terrain.',
    details:
      'Understanding your market, goals, and audience to craft the perfect strategic foundation.',
  },
  {
    number: '02',
    title: 'ENGINEERING',
    description: 'We build the system.',
    details:
      'Architecting elegant solutions that combine creative excellence with technical precision.',
  },
  {
    number: '03',
    title: 'VELOCITY',
    description: 'We scale the output.',
    details:
      'Executing at scale with efficiency and excellence to deliver measurable, lasting impact.',
  },
]

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null)
  const sliderRef = useRef<HTMLDivElement>(null)
  const [activeStep, setActiveStep] = useState(0)

  const handleNext = () => {
    if (activeStep < steps.length - 1) {
      const newStep = activeStep + 1
      setActiveStep(newStep)
      animateSlider(newStep)
    }
  }

  const handlePrev = () => {
    if (activeStep > 0) {
      const newStep = activeStep - 1
      setActiveStep(newStep)
      animateSlider(newStep)
    }
  }

  const animateSlider = (step: number) => {
    if (sliderRef.current) {
      gsap.to(sliderRef.current, {
        x: -step * 100 + '%',
        duration: 0.9,
        ease: 'power4.inOut',
      })
    }
  }

  useEffect(() => {
    // Keyboard navigation
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext()
      if (e.key === 'ArrowLeft') handlePrev()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeStep])

  return (
    <section
      ref={containerRef}
      className="relative w-full py-24 px-6 md:px-12 lg:px-16"
      style={{ backgroundColor: '#FAFAF7' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <div
            className="font-mono text-xs mb-6 inline-block"
            style={{ letterSpacing: '0.2em', color: '#A87B2E' }}
          >
            Process
          </div>

          <h2
            className="font-light mb-6"
            style={{ fontSize: 'clamp(44px, 7vw, 84px)', lineHeight: 1.15, color: '#1B1B1B', letterSpacing: '-0.01em' }}
          >
            Our methodology.
          </h2>

          <p
            className="font-light max-w-2xl"
            style={{ fontSize: '18px', lineHeight: '1.8', color: '#666666' }}
          >
            From discovery through execution, we follow a proven process designed for premium results.
          </p>
        </div>

        {/* Process Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative p-10 transition-all duration-500 cursor-pointer group h-full flex flex-col"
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
              {/* Step Number */}
              <div 
                className="font-mono text-4xl font-light mb-4 transition-all duration-300" 
                style={{ color: '#E8E5DF', letterSpacing: '0.05em' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C8A45C')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#E8E5DF')}
              >
                {step.number}
              </div>

              {/* Step Title */}
              <h3
                className="font-light transition-all duration-300 mb-3"
                style={{
                  fontSize: 'clamp(24px, 3vw, 32px)',
                  color: '#1B1B1B',
                  lineHeight: 1.3,
                  letterSpacing: '0.02em',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C8A45C')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#1B1B1B')}
              >
                {step.title}
              </h3>

              {/* Step Tagline */}
              <p
                className="font-mono text-sm mb-4 transition-colors duration-300"
                style={{ fontSize: '14px', color: '#666666', letterSpacing: '0.05em' }}
              >
                {step.description}
              </p>

              {/* Step Details */}
              <p
                className="font-light flex-grow transition-colors duration-300"
                style={{ fontSize: '15px', color: '#999999', lineHeight: '1.8' }}
              >
                {step.details}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
