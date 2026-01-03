<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

useSeoMeta({
  title: 'İletişim | HostiGo',
  description: '7/24 ulaşabileceğiniz destek kanallarımız. Canlı destek, e-posta ve telefon.',
})

const gridRef = ref<HTMLElement>()

const contacts = [
  {
    icon: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
    title: 'Canlı Destek',
    desc: '7/24 canlı destek hattımızdan anında yardım alın.',
    link: '#',
    linkText: 'Sohbeti Başlat →'
  },
  {
    icon: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6',
    title: 'E-posta',
    desc: 'Detaylı sorularınız için e-posta gönderin.',
    link: 'mailto:destek@hostigo.com',
    linkText: 'destek@hostigo.com'
  },
  {
    icon: 'M15.05 5A5 5 0 0 1 19 8.95M15.05 1A9 9 0 0 1 23 8.94m-1 7.98v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z',
    title: 'Telefon',
    desc: 'Acil durumlar için telefon desteği.',
    link: 'tel:+908501234567',
    linkText: '0850 123 45 67'
  },
  {
    icon: 'M12 2a10 10 0 100 20 10 10 0 000-20zM9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01',
    title: 'Bilgi Bankası',
    desc: 'Sık sorulan sorular ve rehberler.',
    link: '#',
    linkText: 'Dokümantasyon →'
  }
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
  <div>
    <PageHero
      badge="İletişim"
      badge-icon="phone"
      title="Bize Ulaşın"
      highlight="7/24 Destek"
      description="Sorularınız için her zaman buradayız. Size en uygun kanaldan ulaşın."
    />
    
    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-label">İletişim</span>
          <h2 class="section-title">
            <span class="text-gradient">Destek Kanalları</span>
          </h2>
          <p class="section-desc">Size en uygun yöntemle bize ulaşın.</p>
        </div>
        
        <div ref="gridRef" class="grid-4">
          <div v-for="contact in contacts" :key="contact.title" class="card contact-card">
            <div class="card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path :d="contact.icon"/>
              </svg>
            </div>
            <h3 class="card-title contact-title">{{ contact.title }}</h3>
            <p class="card-desc">{{ contact.desc }}</p>
            <a :href="contact.link" class="card-link">{{ contact.linkText }}</a>
          </div>
        </div>
      </div>
    </section>
    
    <FAQAccordion
      title="Sıkça Sorulan Sorular"
      :faqs="[
        { question: 'Destek saatleri nedir?', answer: 'Teknik destek ekibimiz 7/24 hizmet vermektedir. Canlı destek, e-posta ve telefon ile bize ulaşabilirsiniz.' },
        { question: 'Ortalama yanıt süresi ne kadar?', answer: 'Canlı destek için ortalama yanıt süremiz 2 dakikadır. E-posta için maksimum 2 saat içinde dönüş yapıyoruz.' },
        { question: 'Teknik destek ücretsiz mi?', answer: 'Evet, tüm müşterilerimize ücretsiz teknik destek sağlıyoruz.' },
        { question: 'Hangi dillerde destek veriyorsunuz?', answer: 'Türkçe ve İngilizce dillerinde destek veriyoruz.' },
      ]"
    />
  </div>
</template>
