'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Float } from '@react-three/drei'
import { useEffect, useRef, Suspense } from 'react'
import gsap from 'gsap'
import * as THREE from 'three'

function TorusKnotMesh() {
  const meshRef = useRef<THREE.Mesh>(null)

  return (
    <Float speed={0.4} rotationIntensity={1}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[10, 3, 100, 16]} />
        <meshPhysicalMaterial
          color="#C9A96E"
          metalness={0.9}
          roughness={0.1}
          reflectivity={1}
        />
      </mesh>
    </Float>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[10, 10, 10]} color="#C9A96E" intensity={1} />
      <Environment preset="night" />
      <Suspense fallback={null}>
        <TorusKnotMesh />
      </Suspense>
      <OrbitControls autoRotate autoRotateSpeed={0.4} />
    </>
  )
}

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Split headline into words and chars for animation
    if (!headlineRef.current) return

    const headline = headlineRef.current
    const text = headline.innerText
    const words = text.split(' ')

    headline.innerHTML = words
      .map(
        (word) =>
          `<span class="split-line"><span class="split-char">${word}</span></span>`
      )
      .join(' ')

    // GSAP animation
    const chars = headline.querySelectorAll('.split-char')
    gsap.fromTo(
      chars,
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.4,
        ease: 'power4.out',
        stagger: 0.06,
        delay: 0.3,
      }
    )

    // Canvas fade in
    if (canvasRef.current) {
      gsap.fromTo(canvasRef.current, { opacity: 0 }, { opacity: 1, duration: 2 })
    }
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative w-full h-screen overflow-hidden bg-background"
    >
      {/* 3D Canvas Background */}
      <div
        ref={canvasRef}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <Canvas
          dpr={typeof window !== 'undefined' ? window.devicePixelRatio : 1}
          camera={{ position: [0, 0, 25], fov: 75 }}
        >
          <Scene />
        </Canvas>
      </div>

      {/* Text Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col justify-between p-8 md:p-12 pointer-events-auto">
        {/* Top Row */}
        <div className="flex justify-between items-start">
          {/* Left: Logo */}
          <div className="font-mono text-xs md:text-sm tracking-widest text-accent">
            VELORA BUREAU
          </div>

          {/* Right: Nav Links */}
          <div className="flex gap-6 md:gap-12 font-mono text-xs md:text-sm tracking-widest">
            <a href="#work" className="hover:text-accent transition-colors">
              WORK
            </a>
            <a href="#services" className="hover:text-accent transition-colors">
              SERVICES
            </a>
            <a href="#contact" className="hover:text-accent transition-colors">
              CONTACT
            </a>
          </div>
        </div>

        {/* Center: Headline */}
        <div className="flex items-center justify-center flex-col text-center">
          <div
            ref={headlineRef}
            className="text-balance text-foreground font-light tracking-tight leading-tight"
            style={{
              fontSize: 'clamp(64px, 10vw, 140px)',
            }}
          >
            THE ARCHITECTURE OF NEW SUCCESS
          </div>
          <p
            className="font-mono text-xs md:text-sm text-secondary-text mt-6 tracking-widest"
            style={{ letterSpacing: '0.15em' }}
          >
            Luxury creative strategy. Cloud-scale execution.
          </p>
        </div>

        {/* Bottom Row */}
        <div className="flex justify-between items-end">
          {/* Left: Scroll Indicator */}
          <div
            className="font-mono text-xs text-secondary-text -rotate-90 origin-left"
            style={{ letterSpacing: '0.2em' }}
          >
            SCROLL TO EXPLORE
          </div>

          {/* Right: Copyright */}
          <div className="font-mono text-xs text-secondary-text">© 2025</div>
        </div>
      </div>
    </section>
  )
}
