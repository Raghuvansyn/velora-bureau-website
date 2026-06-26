'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Float } from '@react-three/drei'
import { useEffect, useRef, Suspense } from 'react'
import gsap from 'gsap'
import * as THREE from 'three'

function TorusKnotMesh() {
  return (
    <Float speed={0.5} rotationIntensity={0.8} floatIntensity={0.6}>
      <mesh>
        <torusKnotGeometry args={[1.2, 0.4, 256, 24]} />
        <meshStandardMaterial
          color="#C8A45C"
          metalness={0.8}
          roughness={0.15}
        />
      </mesh>
    </Float>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 8, 8]} color="#C8A45C" intensity={1.2} />
      <pointLight position={[-8, -4, -8]} color="#E2C889" intensity={0.4} />
      <Environment preset="studio" />
      <Suspense fallback={null}>
        <TorusKnotMesh />
      </Suspense>
      <OrbitControls autoRotate autoRotateSpeed={0.3} enableZoom={false} enablePan={false} />
    </>
  )
}

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Split headline into words for stagger animation
    if (!headlineRef.current) return

    const headline = headlineRef.current
    const text = headline.innerText
    const words = text.split(' ')

    headline.innerHTML = words
      .map(
        (word) =>
          `<span class="split-line"><span class="split-word">${word}</span></span>`
      )
      .join(' ')

    const ctx = gsap.context(() => {
      // Canvas fade in with subtle blur effect
      if (canvasRef.current) {
        gsap.from(canvasRef.current, {
          opacity: 0,
          filter: 'blur(10px)',
          duration: 1.8,
          ease: 'power2.out',
        })
      }

      // Headline words slide up and fade in
      const words = headline.querySelectorAll('.split-word')
      gsap.from(words, {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        stagger: 0.08,
        delay: 0.5,
      })

      // Subtitle fade in
      if (subtitleRef.current) {
        gsap.from(subtitleRef.current, {
          y: 30,
          opacity: 0,
          duration: 1,
          ease: 'power2.out',
          delay: 1.3,
        })
      }

      // CTA slide in
      if (ctaRef.current) {
        gsap.from(ctaRef.current, {
          y: 20,
          opacity: 0,
          duration: 0.9,
          ease: 'power2.out',
          delay: 1.5,
        })
      }
    })

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative w-full h-screen overflow-hidden"
      style={{ backgroundColor: '#FAFAF7' }}
    >
      {/* 3D Canvas Background */}
      <div
        ref={canvasRef}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <Canvas
          dpr={typeof window !== 'undefined' ? window.devicePixelRatio : 1}
          camera={{ position: [0, 0, 5], fov: 60 }}
          style={{ background: '#FAFAF7' }}
        >
          <Scene />
        </Canvas>
      </div>

      {/* Text Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col justify-between p-8 md:p-16 pointer-events-auto">
        {/* Top Row */}
        <div className="flex justify-between items-start">
          {/* Left: Logo */}
          <div className="font-mono text-xs md:text-sm tracking-widest" style={{ color: '#C8A45C' }}>
            VELORA BUREAU
          </div>

          {/* Right: Nav Links */}
          <div className="flex gap-8 md:gap-12 font-mono text-xs md:text-sm tracking-wide" style={{ color: '#1B1B1B' }}>
            <a href="#work" className="transition-colors duration-300 hover:opacity-60">
              WORK
            </a>
            <a href="#services" className="transition-colors duration-300 hover:opacity-60">
              SERVICES
            </a>
            <a href="#contact" className="transition-colors duration-300 hover:opacity-60">
              CONTACT
            </a>
          </div>
        </div>

        {/* Center: Headline */}
        <div className="flex items-center justify-center flex-col text-center mx-auto max-w-5xl">
          <div
            ref={headlineRef}
            className="text-balance font-light tracking-tight leading-tight"
            style={{
              fontSize: 'clamp(56px, 9vw, 120px)',
              color: '#1B1B1B',
              lineHeight: 1.1,
            }}
          >
            THE ARCHITECTURE OF NEW SUCCESS
          </div>
          <div
            ref={subtitleRef}
            className="font-mono text-sm md:text-base mt-8 tracking-wide"
            style={{ color: '#666666', letterSpacing: '0.06em' }}
          >
            Luxury creative strategy. Cloud-scale execution.
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex justify-between items-end">
          {/* Left: Scroll Indicator */}
          <div
            className="font-mono text-xs transition-opacity duration-300 scroll-indicator"
            style={{
              color: '#A87B2E',
              letterSpacing: '0.2em',
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
            }}
          >
            ↓
          </div>

          {/* Right: CTA */}
          <div
            ref={ctaRef}
            className="font-mono text-xs px-7 py-3 border transition-all duration-500 button-premium relative overflow-hidden group"
            style={{
              color: '#1B1B1B',
              borderColor: '#E8E5DF',
              cursor: 'pointer',
              letterSpacing: '0.08em',
              fontWeight: 500,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#C8A45C'
              e.currentTarget.style.backgroundColor = '#F5F3EF'
              e.currentTarget.style.color = '#C8A45C'
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(200, 164, 92, 0.12)'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#E8E5DF'
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.color = '#1B1B1B'
              e.currentTarget.style.boxShadow = 'none'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            Start a project →
          </div>
        </div>
      </div>
    </section>
  )
}
