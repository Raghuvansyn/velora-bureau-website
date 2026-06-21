'use client'

import { useEffect } from 'react'

export default function LayoutClient() {
  useEffect(() => {
    // Register GSAP ScrollTrigger on client side
    try {
      const gsap = require('gsap')
      const ScrollTrigger = require('gsap/ScrollTrigger')

      if (typeof window !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger)
      }
    } catch (error) {
      console.warn('[v0] GSAP registration warning:', error)
    }
  }, [])

  return null
}
