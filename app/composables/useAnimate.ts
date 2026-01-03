/**
 * useAnimate Composable
 * Unified animation utilities for GSAP and Anime.js
 * Handles reduced motion preferences automatically
 */

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export const useAnimate = () => {
  const prefersReducedMotion = ref(false)

  onMounted(() => {
    prefersReducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    
    // Listen for changes
    window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (e) => {
      prefersReducedMotion.value = e.matches
    })
  })

  // === GSAP Timeline Factories ===

  /**
   * Hero entrance animation timeline
   */
  const createHeroTimeline = (container: HTMLElement) => {
    if (prefersReducedMotion.value) {
      gsap.set(container.querySelectorAll('[data-animate]'), { opacity: 1, y: 0 })
      return null
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.from(container.querySelector('[data-animate="badge"]'), {
      opacity: 0,
      y: 20,
      duration: 0.6,
    })
    .from(container.querySelector('[data-animate="title"]'), {
      opacity: 0,
      y: 40,
      duration: 0.8,
    }, '-=0.3')
    .from(container.querySelector('[data-animate="subtitle"]'), {
      opacity: 0,
      y: 30,
      duration: 0.6,
    }, '-=0.4')
    .from(container.querySelector('[data-animate="toggle"]'), {
      opacity: 0,
      scale: 0.9,
      duration: 0.5,
    }, '-=0.3')
    .from(container.querySelectorAll('[data-animate="cta"]'), {
      opacity: 0,
      y: 20,
      stagger: 0.1,
      duration: 0.5,
    }, '-=0.2')

    return tl
  }

  /**
   * Pricing cards stagger entrance
   */
  const createPricingTimeline = (cards: HTMLElement[]) => {
    if (prefersReducedMotion.value) {
      gsap.set(cards, { opacity: 1, y: 0 })
      return null
    }

    return gsap.timeline()
      .from(cards, {
        opacity: 0,
        y: 60,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
      })
  }

  /**
   * Featured card hover timeline
   */
  const createFeaturedHoverTimeline = (card: HTMLElement) => {
    if (prefersReducedMotion.value) return null

    const tl = gsap.timeline({ paused: true })
    
    tl.to(card, {
      scale: 1.03,
      boxShadow: '0 0 40px -10px hsl(217 91% 60% / 0.5)',
      duration: 0.3,
      ease: 'power2.out',
    })

    return tl
  }

  /**
   * Scroll-triggered fade in
   */
  const createScrollFadeIn = (element: HTMLElement, options?: ScrollTrigger.Vars) => {
    if (prefersReducedMotion.value) {
      gsap.set(element, { opacity: 1, y: 0 })
      return null
    }

    return gsap.from(element, {
      opacity: 0,
      y: 50,
      duration: 0.8,
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
        ...options,
      },
    })
  }

  /**
   * Stagger children on scroll
   */
  const createScrollStagger = (container: HTMLElement, childSelector: string) => {
    if (prefersReducedMotion.value) {
      gsap.set(container.querySelectorAll(childSelector), { opacity: 1, y: 0 })
      return null
    }

    return gsap.from(container.querySelectorAll(childSelector), {
      opacity: 0,
      y: 40,
      stagger: 0.1,
      duration: 0.6,
      scrollTrigger: {
        trigger: container,
        start: 'top 80%',
      },
    })
  }

  // === Anime.js Micro-interactions ===

  /**
   * Button pulse effect on hover
   */
  const pulseButton = async (element: HTMLElement) => {
    if (prefersReducedMotion.value) return

    const anime = (await import('animejs')).default
    
    anime({
      targets: element,
      scale: [1, 1.02, 1],
      duration: 300,
      easing: 'easeOutQuad',
    })
  }

  /**
   * Gauge needle rotation
   */
  const rotateNeedle = async (element: HTMLElement, degrees: number) => {
    const anime = (await import('animejs')).default
    
    if (prefersReducedMotion.value) {
      element.style.transform = `rotate(${degrees}deg)`
      return
    }

    anime({
      targets: element,
      rotate: degrees,
      duration: 1500,
      easing: 'easeOutElastic(1, 0.5)',
    })
  }

  /**
   * Counter animation
   */
  const animateCounter = async (element: HTMLElement, endValue: number) => {
    const anime = (await import('animejs')).default
    
    if (prefersReducedMotion.value) {
      element.textContent = endValue.toString()
      return
    }

    const obj = { value: 0 }
    anime({
      targets: obj,
      value: endValue,
      round: 1,
      duration: 2000,
      easing: 'easeOutExpo',
      update: () => {
        element.textContent = obj.value.toString()
      },
    })
  }

  /**
   * Floating decoration animation
   */
  const floatElement = async (element: HTMLElement) => {
    if (prefersReducedMotion.value) return

    const anime = (await import('animejs')).default
    
    anime({
      targets: element,
      translateY: [-15, 15],
      duration: 4000,
      direction: 'alternate',
      loop: true,
      easing: 'easeInOutSine',
    })
  }

  /**
   * Glow pulse animation
   */
  const glowPulse = async (element: HTMLElement) => {
    if (prefersReducedMotion.value) return

    const anime = (await import('animejs')).default
    
    anime({
      targets: element,
      opacity: [0.5, 1],
      scale: [1, 1.1],
      duration: 2000,
      direction: 'alternate',
      loop: true,
      easing: 'easeInOutSine',
    })
  }

  // === Cleanup ===

  const killAllScrollTriggers = () => {
    ScrollTrigger.getAll().forEach(st => st.kill())
  }

  return {
    prefersReducedMotion,
    // GSAP
    createHeroTimeline,
    createPricingTimeline,
    createFeaturedHoverTimeline,
    createScrollFadeIn,
    createScrollStagger,
    killAllScrollTriggers,
    // Anime.js
    pulseButton,
    rotateNeedle,
    animateCounter,
    floatElement,
    glowPulse,
    // Raw access
    gsap,
    ScrollTrigger,
  }
}
