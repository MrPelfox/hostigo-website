/**
 * Anime.js Client Plugin
 * Lightweight micro-interactions: pulses, SVG rotations, small UI animations
 * Only runs on client-side to avoid SSR issues
 */

export default defineNuxtPlugin(async () => {
  // Dynamic import for code splitting
  const animeModule = await import('animejs')
  const anime = animeModule.default || animeModule

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return {
    provide: {
      anime,
      animeReducedMotion: prefersReducedMotion,
    },
  }
})
