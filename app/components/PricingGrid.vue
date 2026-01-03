<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const gridRef = ref<HTMLElement>()

const plans = [
  {
    name: 'Starter',
    description: 'Kişisel projeler için ideal',
    price: 49,
    period: 'ay',
    features: [
      '1 vCPU',
      '2 GB RAM',
      '50 GB NVMe SSD',
      '1 TB Transfer',
      'Ücretsiz SSL',
      'Günlük Yedekleme',
    ],
    cta: 'Başla',
  },
  {
    name: 'Professional',
    description: 'Büyüyen işletmeler için',
    price: 149,
    period: 'ay',
    features: [
      '4 vCPU',
      '8 GB RAM',
      '200 GB NVMe SSD',
      '5 TB Transfer',
      'Ücretsiz SSL',
      'Saatlik Yedekleme',
      'Öncelikli Destek',
      'DDoS Koruması',
    ],
    cta: 'Başla',
    popular: true,
  },
  {
    name: 'Enterprise',
    description: 'Yüksek trafik için optimize',
    price: 399,
    period: 'ay',
    features: [
      '16 vCPU',
      '32 GB RAM',
      '500 GB NVMe SSD',
      'Sınırsız Transfer',
      'Ücretsiz SSL',
      'Anlık Yedekleme',
      '7/24 Özel Destek',
      'Gelişmiş DDoS',
      'Özel IP',
    ],
    cta: 'İletişime Geç',
  },
]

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
    stagger: 0.12,
    duration: 0.7,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: gridRef.value,
      start: 'top 85%',
    },
  })
})
</script>

<template>
  <section id="pricing" class="section">
    <div class="container">
      <div class="section-header">
        <span class="section-label">Fiyatlandırma</span>
        <h2 class="section-title">
          <span class="text-gradient">Basit ve Şeffaf</span> Fiyatlar
        </h2>
        <p class="section-desc">
          Gizli ücret yok. İhtiyacınıza uygun planı seçin ve hemen başlayın.
        </p>
      </div>

      <div ref="gridRef" class="grid-3">
        <PricingCard
          v-for="(plan, index) in plans"
          :key="plan.name"
          :plan="plan"
          :featured="index === 1"
        />
      </div>

      <p class="section-note">
        Tüm planlar 14 gün ücretsiz deneme içerir. Kredi kartı gerekmez.
      </p>
    </div>
  </section>
</template>
