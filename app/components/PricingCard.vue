<script setup lang="ts">
interface Plan {
  name: string
  description: string
  price: number
  period: string
  features: string[]
  cta: string
  popular?: boolean
}

interface Props {
  plan: Plan
  featured?: boolean
}

withDefaults(defineProps<Props>(), {
  featured: false,
})

const showAllFeatures = ref(false)
</script>

<template>
  <div
    :class="['card', { featured }]"
    data-animation-id="pricing-card"
  >
    <div v-if="featured" class="card-badge">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
      Önerilen
    </div>

    <div class="header">
      <h3 class="card-title">{{ plan.name }}</h3>
      <p class="card-desc">{{ plan.description }}</p>
    </div>

    <div class="card-divider" />

    <div class="card-price">
      <span class="card-price-value">₺{{ plan.price }}</span>
      <span class="card-price-period">/ {{ plan.period }}</span>
    </div>

    <button class="card-cta">{{ plan.cta }}</button>

    <ul class="card-features">
      <li v-for="(feature, i) in (showAllFeatures ? plan.features : plan.features.slice(0, 6))" :key="i">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M5 13l4 4L19 7" />
        </svg>
        {{ feature }}
      </li>
    </ul>

    <div v-if="plan.features.length > 6" class="more">
      <div class="more-line" />
      <button class="more-btn" @click="showAllFeatures = !showAllFeatures">
        {{ showAllFeatures ? 'Gizle' : `+${plan.features.length - 6} Özellik` }}
      </button>
    </div>
  </div>
</template>
