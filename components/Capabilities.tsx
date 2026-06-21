'use client'

import { useEffect, useRef, useState, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Environment, Float } from '@react-three/drei'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import * as THREE from 'three'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    id: '01',
    label: 'CONTENT',
    title: 'Premium Content Creation',
    description:
      'Strategic storytelling that captures attention and drives engagement across all digital platforms.',
  },
  {
    id: '02',
    label: 'CLOUD',
    title: 'Cloud Architecture',
    description:
      'Scalable infrastructure solutions built for performance, security, and enterprise-grade reliability.',
  },
  {
    id: '03',
    label: 'STRATEGY',
    title: 'Creative Strategy',
    description:
      'Data-driven insights that shape innovative campaigns and transform market positioning.',
  },
  {
    id: '04',
    label: 'IDENTITY',
    title: 'Digital Identity Systems',
    description:
      'Comprehensive brand systems that ensure consistency and strengthen market presence.',
  },
]

interface RotatingBoxProps {
  scrollProgress: number
}

function RotatingBox({ scrollProgress }: RotatingBoxProps) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y = scrollProgress * Math.PI * 4
      meshRef.current.rotation.x = Math.sin(scrollProgress * Math.PI) * 0.5
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5}>
      <mesh ref={meshRef}>
        <boxGeometry args={[4, 4, 4]} />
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

function CapabilitiesScene({ scrollProgress }: { scrollProgress: number }) {
  const { camera } = useThree()

  useFrame(() => {
    camera.position.z = 5 - scrollProgress * 1.5
  })

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} color="#C9A96E" intensity={1} />
      <Environment preset="warehouse" />
      <Suspense fallback={null}>
        <RotatingBox scrollProgress={scrollProgress} />
      </Suspense>
    </>
  )
}

export default function Capabilities() {
  const containerRef = useRef<HTMLDivElement>(null)
  const leftColRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!containerRef.current || !isClient) return

    const ctx = gsap.context(() => {
      const trigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        pin: false,
        onUpdate: (self) => {
          setScrollProgress(self.progress)
        },
      })

      return () => {
        trigger.kill()
      }
    })

    return () => ctx.revert()
  }, [isClient])

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-background section-padding"
      style={{ minHeight: '300vh' }}
    >
      {/* Pinned Content */}
      <div className="sticky top-0 h-screen w-full flex">
        {/* Left Column - 40% */}
        <div
          ref={leftColRef}
          className="w-2/5 flex flex-col justify-center px-12 py-16 overflow-hidden"
        >
          {(() => {
            const serviceIndex = Math.min(
              Math.floor(scrollProgress * services.length),
              services.length - 1
            )
            const service = services[serviceIndex]

            return (
              <>
                {/* Background Number */}
                <div
                  className="font-light text-foreground mb-8 opacity-10"
                  style={{
                    fontSize: 'clamp(100px, 15vw, 180px)',
                    lineHeight: 1,
                  }}
                >
                  {service.id}
                </div>

                {/* Service Label */}
                <div
                  className="font-mono text-xs md:text-sm tracking-widest text-accent mb-4"
                  style={{ letterSpacing: '0.3em' }}
                >
                  {service.label}
                </div>

                {/* Service Title */}
                <h2
                  className="font-light text-foreground mb-6 leading-tight"
                  style={{
                    fontSize: 'clamp(36px, 5vw, 64px)',
                  }}
                >
                  {service.title}
                </h2>

                {/* Service Description */}
                <p className="text-secondary-text font-light leading-relaxed max-w-md">
                  {service.description}
                </p>
              </>
            )
          })()}
        </div>

        {/* Right Column - 60% with 3D Canvas */}
        <div className="w-3/5 hidden md:block pointer-events-none">
          {isClient && (
            <Canvas
              dpr={typeof window !== 'undefined' ? window.devicePixelRatio : 1}
              camera={{ position: [0, 0, 8], fov: 60 }}
            >
              <CapabilitiesScene scrollProgress={scrollProgress} />
            </Canvas>
          )}
        </div>
      </div>

      {/* Mobile fallback - hide 3D on small screens */}
      <div className="md:hidden w-full px-6 py-12 text-center">
        <p className="text-secondary-text text-sm">
          3D visualization available on desktop
        </p>
      </div>
    </section>
  )
}
