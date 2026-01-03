<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const sectionRef = ref<HTMLElement>()
const hasAnimated = ref(false)

const stats = ref([
  { value: 0, target: 10, suffix: 'K+', label: 'Aktif Müşteri' },
  { value: 0, target: 99.9, suffix: '%', label: 'Uptime', decimals: 1 },
  { value: 0, target: 50, suffix: '+', label: 'Sunucu Lokasyonu' },
  { value: 0, target: 5, suffix: 'dk', prefix: '<', label: 'Destek Yanıt Süresi' },
])

onMounted(async () => {
  await nextTick()
  if (!sectionRef.value) return

  gsap.registerPlugin(ScrollTrigger)

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  ScrollTrigger.create({
    trigger: sectionRef.value,
    start: 'top 80%',
    onEnter: () => {
      if (hasAnimated.value) return
      hasAnimated.value = true

      if (prefersReducedMotion) {
        stats.value.forEach((stat) => {
          stat.value = stat.target
        })
        return
      }

      // Animate each stat
      stats.value.forEach((stat, index) => {
        const statEl = sectionRef.value?.querySelectorAll('.stat-item')[index]
        const valueEl = statEl?.querySelector('.stat-value')

        // Initial state
        gsap.set(statEl, {
          opacity: 0,
          y: 30,
          filter: 'blur(10px)',
        })

        // Animate in with stagger
        gsap.to(statEl, {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.8,
          delay: index * 0.15,
          ease: 'power3.out',
        })

        // Count up animation
        const obj = { value: 0 }
        gsap.to(obj, {
          value: stat.target,
          duration: 2,
          delay: index * 0.15 + 0.3,
          ease: 'power2.out',
          onUpdate: () => {
            stat.value = stat.decimals 
              ? Math.round(obj.value * 10) / 10 
              : Math.round(obj.value)
            
            // Motion blur during counting
            if (valueEl) {
              const progress = obj.value / stat.target
              const blur = Math.max(0, (1 - progress) * 3)
              gsap.set(valueEl, { filter: `blur(${blur}px)` })
            }
          },
          onComplete: () => {
            if (valueEl) {
              gsap.set(valueEl, { filter: 'blur(0px)' })
            }
          },
        })
      })
    },
  })
})

const formatValue = (stat: typeof stats.value[0]) => {
  const val = stat.decimals 
    ? stat.value.toFixed(stat.decimals) 
    : Math.round(stat.value)
  return `${stat.prefix || ''}${val}${stat.suffix}`
}
</script>

<template>
  <section ref="sectionRef" class="stats-section">
    <div class="stats-container">
      <div v-for="stat in stats" :key="stat.label" class="stat-item">
        <span class="stat-value">{{ formatValue(stat) }}</span>
        <span class="stat-label">{{ stat.label }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stats-section {
  padding: 80px 24px;
  border-top: 1px solid hsl(0 0% 10%);
  border-bottom: 1px solid hsl(0 0% 10%);
  position: relative;
  overflow: hidden;
}

.stats-section::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 600px;
  height: 300px;
  background: radial-gradient(ellipse, hsl(0 0% 12% / 0.8) 0%, transparent 70%);
  pointer-events: none;
}

.stats-container {
  max-width: 1000px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
  position: relative;
  z-index: 1;
}

@media (max-width: 768px) {
  .stats-container {
    grid-template-columns: repeat(2, 1fr);
    gap: 40px 24px;
  }
}

.stat-item {
  text-align: center;
  will-change: transform, opacity, filter;
}

.stat-value {
  display: block;
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  margin-bottom: 8px;
  background: linear-gradient(180deg, hsl(0 0% 100%) 0%, hsl(0 0% 65%) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  will-change: filter;
}

.stat-label {
  font-size: 0.875rem;
  color: hsl(0 0% 50%);
  letter-spacing: 0.01em;
}
</style>
