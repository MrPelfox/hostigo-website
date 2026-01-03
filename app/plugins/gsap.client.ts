/**
 * GSAP Client Plugin
 * Timeline-driven animations, scroll triggers, complex motion
 * Only runs on client-side to avoid SSR issues
 */

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default defineNuxtPlugin(() => {
  // Register plugins
  gsap.registerPlugin(ScrollTrigger)

  // Global GSAP configuration for performance
  gsap.config({
    force3D: true,
    nullTargetWarn: false,
  })

  // Default ease for smooth animations
  gsap.defaults({
    ease: 'power3.out',
    duration: 0.8,
  })

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Provide GSAP instance and utilities
  return {
    provide: {
      gsap,
      ScrollTrigger,
      prefersReducedMotion,
    },
  }
})
