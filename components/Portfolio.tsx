'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    id: '001',
    title: 'Aura Brand Campaign',
    categories: 'Content + Strategy',
    year: '2024',
  },
  {
    id: '002',
    title: 'Nexus Cloud Migration',
    categories: 'Cloud Architecture',
    year: '2024',
  },
  {
    id: '003',
    title: 'Obsidian Identity System',
    categories: 'Digital Identity',
    year: '2023',
  },
  {
    id: '004',
    title: 'Vanta E-Commerce Platform',
    categories: 'Cloud + Content',
    year: '2023',
  },
]

interface ProjectRowProps {
  project: (typeof projects)[0]
  index: number
}

function ProjectRow({ project, index }: ProjectRowProps) {
  const rowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!rowRef.current) return

    gsap.fromTo(
      rowRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: rowRef.current,
          start: 'top 80%',
          end: 'top 20%',
          scrub: 0,
        },
      }
    )
  }, [])

  return (
    <div
      ref={rowRef}
      className="border-t border-border-color group cursor-pointer transition-all duration-300 hover:bg-subtle-bg hover:px-4 hover:py-6"
      style={{
        borderTopColor: 'var(--border-color)',
        paddingTop: '3rem',
        paddingBottom: '3rem',
      }}
    >
      <div className="flex justify-between items-center gap-8">
        {/* Left Column */}
        <div className="flex-1">
          <div
            className="font-mono text-xs md:text-sm mb-2 opacity-60 group-hover:opacity-100 transition-opacity"
            style={{ letterSpacing: '0.2em' }}
          >
            {project.id}
          </div>
          <h3
            className="font-light text-foreground group-hover:text-accent transition-colors"
            style={{
              fontSize: 'clamp(28px, 4vw, 52px)',
            }}
          >
            {project.title}
          </h3>
        </div>

        {/* Right Column */}
        <div className="text-right min-w-fit">
          <div
            className="font-mono text-xs md:text-sm text-secondary-text mb-2 opacity-60 group-hover:opacity-100 transition-opacity"
            style={{ letterSpacing: '0.15em' }}
          >
            {project.categories}
          </div>
          <div
            className="font-mono text-xs md:text-sm text-secondary-text"
            style={{ letterSpacing: '0.1em' }}
          >
            {project.year}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const portfolioRef = useRef<HTMLDivElement>(null)

  return (
    <section
      ref={portfolioRef}
      className="w-full bg-background section-padding"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        {/* Section Header */}
        <h2
          className="font-light text-foreground mb-16 text-balance"
          style={{
            fontSize: 'clamp(48px, 7vw, 88px)',
          }}
        >
          Selected Work
        </h2>

        {/* Projects Grid */}
        <div className="space-y-0">
          {projects.map((project, index) => (
            <ProjectRow key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
