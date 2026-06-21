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
      className="relative w-full min-h-screen bg-background section-padding overflow-hidden vignette flex flex-col justify-center"
    >
      {/* Counter */}
      <div className="absolute top-12 left-12 font-mono text-sm text-secondary-text tracking-widest">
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
                className="font-mono text-xs md:text-sm text-accent mb-6 tracking-widest"
                style={{ letterSpacing: '0.3em' }}
              >
                STEP {step.number}
              </div>

              {/* Step Title */}
              <h2
                className="font-light text-foreground mb-4 leading-tight text-balance"
                style={{
                  fontSize: 'clamp(52px, 8vw, 120px)',
                }}
              >
                {step.title}
              </h2>

              {/* Step Description */}
              <p
                className="font-mono text-lg md:text-xl text-accent mb-8"
                style={{ letterSpacing: '0.05em' }}
              >
                {step.description}
              </p>

              {/* Step Details */}
              <p className="text-secondary-text font-light leading-relaxed max-w-2xl text-lg">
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
          className="font-mono text-sm border border-secondary-text px-4 py-2 hover:border-accent hover:text-accent transition-colors disabled:opacity-30 disabled:cursor-not-allowed tracking-widest"
          style={{ letterSpacing: '0.1em' }}
        >
          ← PREV
        </button>
        <button
          onClick={handleNext}
          disabled={activeStep === steps.length - 1}
          className="font-mono text-sm border border-secondary-text px-4 py-2 hover:border-accent hover:text-accent transition-colors disabled:opacity-30 disabled:cursor-not-allowed tracking-widest"
          style={{ letterSpacing: '0.1em' }}
        >
          NEXT →
        </button>
      </div>
    </section>
  )
}
