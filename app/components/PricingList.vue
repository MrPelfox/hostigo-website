<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { ServerCategory } from '~/data/serverPlans'
import { getLocationLabel, getLocationOptions, formatCPU, formatRAM, formatStorage, formatTraffic, formatPort } from '~/data/serverPlans'

interface Props {
  data: ServerCategory
}

const props = defineProps<Props>()

const gridRef = ref<HTMLElement>()
const currency = ref<'TRY' | 'USD'>('TRY')
const selectedLocation = ref('all')

const locationOptions = computed(() => getLocationOptions(props.data.availableLocations))

const filteredPlans = computed(() => {
  if (selectedLocation.value === 'all') {
    return props.data.plans
  }
  return props.data.plans.filter(plan => plan.location === selectedLocation.value)
})

const formatPrice = (plan: typeof props.data.plans[0]) => {
  if (currency.value === 'USD') {
    return `$${plan.priceUSD}`
  }
  return `₺${plan.priceTRY}`
}

const getFeatures = (plan: typeof props.data.plans[0]) => {
  return [
    formatCPU(plan.cpu),
    formatRAM(plan.ram),
    formatStorage(plan.storage),
    formatTraffic(plan.traffic),
    `${formatPort(plan.port)} Port`,
  ]
}

onMounted(async () => {
  await nextTick()
  if (!gridRef.value) return

  gsap.registerPlugin(ScrollTrigger)
  
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) return

  const cards = gridRef.value.querySelectorAll('.card')
  
  gsap.from(cards, {
    opacity: 0,
    y: 50,
    stagger: 0.1,
    duration: 0.6,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: gridRef.value,
      start: 'top 85%',
    },
  })
})
</script>

<template>
  <section class="section">
    <div class="container">
      <div class="section-header">
        <span class="section-label">{{ data.subtitle }}</span>
        <h2 class="section-title">
          <span class="text-gradient">{{ data.name }}</span>
        </h2>
        <p class="section-desc">{{ data.description }}</p>
      </div>
      
      <div class="filters">
        <div class="filter-group">
          <span class="filter-label">Para Birimi</span>
          <div class="toggle-group">
            <button 
              :class="['toggle-btn', { active: currency === 'TRY' }]"
              @click="currency = 'TRY'"
            >
              ₺ TRY
            </button>
            <button 
              :class="['toggle-btn', { active: currency === 'USD' }]"
              @click="currency = 'USD'"
            >
              $ USD
            </button>
          </div>
        </div>
        
        <div v-if="locationOptions.length > 2" class="filter-group">
          <span class="filter-label">Lokasyon</span>
          <div class="toggle-group">
            <button 
              v-for="loc in locationOptions" 
              :key="loc.value"
              :class="['toggle-btn', { active: selectedLocation === loc.value }]"
              @click="selectedLocation = loc.value"
            >
              {{ loc.label }}
            </button>
          </div>
        </div>
      </div>
      
      <div ref="gridRef" class="grid-3">
        <div 
          v-for="plan in filteredPlans" 
          :key="plan.id" 
          :class="['card', { featured: plan.popular }]"
        >
          <div v-if="plan.popular" class="card-badge">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            Popüler
          </div>

          <div class="card-header">
            <h3 class="card-title">{{ plan.name }}</h3>
            <p class="card-desc">{{ getLocationLabel(plan.location) }}</p>
          </div>

          <div class="card-divider" />

          <div class="card-price">
            <span class="card-price-value">{{ formatPrice(plan) }}</span>
            <span class="card-price-period">/ ay</span>
          </div>

          <a :href="plan.orderUrl" class="card-cta" target="_blank">Sipariş Ver</a>

          <ul class="card-features">
            <li v-for="(feature, i) in getFeatures(plan)" :key="i">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 13l4 4L19 7" />
              </svg>
              {{ feature }}
            </li>
          </ul>
        </div>
      </div>

      <p class="section-note">
        Tüm planlar 14 gün para iade garantisi içerir.
      </p>
    </div>
  </section>
</template>
