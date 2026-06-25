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
      className="relative w-full min-h-screen section-padding overflow-hidden flex flex-col justify-center"
      style={{ backgroundColor: '#FAFAF7' }}
    >
      {/* Counter */}
      <div className="absolute top-12 left-12 font-mono text-sm tracking-widest" style={{ color: '#A87B2E' }}>
        {String(activeStep + 1).padStart(2, '0')} /{' '}
        {String(steps.length).padStart(2, '0')}
      </div>

      {/* Slider Container */}
      <div className="flex-1 flex items-center overflow-hidden">
        <div
          ref={sliderRef}
          className="flex w-full"
          style={{
            transform: `translateX(${-activeStep * 100}%)`,
            transition: 'transform 0.9s cubic-bezier(0.77, 0, 0.175, 1)',
          }}
        >
          {steps.map((step, index) => (
            <div
              key={index}
              className="w-full h-full flex-shrink-0 px-8 md:px-16 flex flex-col justify-center"
            >
              {/* Step Label */}
              <div
                className="font-mono text-xs md:text-sm mb-6 tracking-widest"
                style={{ letterSpacing: '0.3em', color: '#A87B2E' }}
              >
                STEP {step.number}
              </div>

              {/* Step Title */}
              <h2
                className="font-light mb-4 leading-tight text-balance"
                style={{
                  fontSize: 'clamp(52px, 8vw, 120px)',
                  color: '#1B1B1B',
                }}
              >
                {step.title}
              </h2>

              {/* Step Description */}
              <p
                className="font-mono text-lg md:text-xl mb-8"
                style={{ letterSpacing: '0.05em', color: '#C8A45C' }}
              >
                {step.description}
              </p>

              {/* Step Details */}
              <p className="font-light leading-relaxed max-w-2xl text-lg" style={{ color: '#666666' }}>
                {step.details}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-12 right-12 flex gap-6">
        <button
          onClick={handlePrev}
          disabled={activeStep === 0}
          className="font-mono text-sm px-4 py-2 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed tracking-widest"
          style={{
            letterSpacing: '0.1em',
            color: activeStep === 0 ? '#E8E5DF' : '#1B1B1B',
            border: `1px solid ${activeStep === 0 ? '#E8E5DF' : '#E8E5DF'}`,
          }}
          onMouseEnter={(e) => {
            if (activeStep > 0) {
              e.currentTarget.style.borderColor = '#C8A45C'
              e.currentTarget.style.color = '#C8A45C'
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#E8E5DF'
            e.currentTarget.style.color = '#1B1B1B'
          }}
        >
          ← PREV
        </button>
        <button
          onClick={handleNext}
          disabled={activeStep === steps.length - 1}
          className="font-mono text-sm px-4 py-2 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed tracking-widest"
          style={{
            letterSpacing: '0.1em',
            color: activeStep === steps.length - 1 ? '#E8E5DF' : '#1B1B1B',
            border: `1px solid ${activeStep === steps.length - 1 ? '#E8E5DF' : '#E8E5DF'}`,
          }}
          onMouseEnter={(e) => {
            if (activeStep < steps.length - 1) {
              e.currentTarget.style.borderColor = '#C8A45C'
              e.currentTarget.style.color = '#C8A45C'
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#E8E5DF'
            e.currentTarget.style.color = '#1B1B1B'
          }}
        >
          NEXT →
        </button>
      </div>
    </section>
  )
}
