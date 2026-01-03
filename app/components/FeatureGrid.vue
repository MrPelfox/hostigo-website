<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface Props {
  title?: string
  subtitle?: string
  features?: Array<{
    icon: string
    title: string
    description: string
  }>
}

withDefaults(defineProps<Props>(), {
  title: 'Neden Bizi Tercih Etmelisiniz?',
  subtitle: 'Özellikler',
  features: () => [
    { icon: 'speed', title: 'Yıldırım Hızı', description: 'NVMe SSD depolama ve optimize edilmiş altyapı ile milisaniye düzeyinde yanıt süreleri.' },
    { icon: 'security', title: 'Gelişmiş Güvenlik', description: 'DDoS koruması, WAF, SSL sertifikaları ve düzenli güvenlik taramaları.' },
    { icon: 'support', title: '7/24 Destek', description: 'Uzman teknik ekibimiz her an yanınızda. Ortalama yanıt süresi 5 dakika.' },
    { icon: 'scale', title: 'Kolay Ölçekleme', description: 'Tek tıkla kaynak artırma. Trafiğiniz arttıkça altyapınız da büyüsün.' },
    { icon: 'backup', title: 'Otomatik Yedekleme', description: 'Günlük otomatik yedeklemeler ve tek tıkla geri yükleme imkanı.' },
    { icon: 'global', title: 'Global Ağ', description: 'Türkiye, Almanya ve Hollanda lokasyonları ile düşük gecikme süresi.' },
  ]
})

const gridRef = ref<HTMLElement>()

onMounted(async () => {
  await nextTick()
  if (!gridRef.value) return

  gsap.registerPlugin(ScrollTrigger)
  
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) return

  const cards = gridRef.value.querySelectorAll('.card')
  
  gsap.from(cards, {
    opacity: 0,
    y: 40,
    stagger: 0.08,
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
  <section id="features" class="section">
    <div class="container">
      <div class="section-header">
        <span class="section-label">{{ subtitle }}</span>
        <h2 class="section-title">
          <span class="text-gradient">{{ title }}</span>
        </h2>
      </div>

      <div ref="gridRef" class="feature-grid">
        <FeatureCard
          v-for="feature in features"
          :key="feature.title"
          :icon="feature.icon"
          :title="feature.title"
          :description="feature.description"
        />
      </div>
    </div>
  </section>
</template>
