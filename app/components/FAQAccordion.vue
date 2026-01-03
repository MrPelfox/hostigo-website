<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface Props {
  title?: string
  faqs?: Array<{
    question: string
    answer: string
  }>
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Sıkça Sorulan Sorular',
  faqs: () => [
    { question: 'Hosting hizmetinizi nasıl kullanmaya başlayabilirim?', answer: 'Kayıt olduktan sonra kontrol panelinize erişebilir ve dakikalar içinde sunucunuzu kurabilirsiniz. Tüm planlarımız 14 gün ücretsiz deneme içerir.' },
    { question: 'Hangi ödeme yöntemlerini kabul ediyorsunuz?', answer: 'Kredi kartı, banka havalesi ve PayPal ile ödeme yapabilirsiniz. Kurumsal müşterilerimiz için fatura ile ödeme seçeneği de mevcuttur.' },
    { question: 'Uptime garantiniz nedir?', answer: '%99.9 uptime garantisi sunuyoruz. Bu garantiyi karşılayamadığımız durumlarda hesabınıza otomatik kredi yansıtılır.' },
    { question: 'Planımı nasıl yükseltebilirim?', answer: 'Kontrol panelinizden tek tıkla plan yükseltme yapabilirsiniz. Yükseltme anında aktif olur ve kalan süreniz için fark ücreti hesaplanır.' },
    { question: 'SSH erişimi sağlıyor musunuz?', answer: 'Evet, tüm VPS ve dedicated sunucu planlarımızda tam root SSH erişimi sağlıyoruz.' },
    { question: 'Yedekleme nasıl çalışıyor?', answer: 'Günlük otomatik yedeklemeler alınır ve 7 gün boyunca saklanır. Tek tıkla geri yükleme yapabilir veya yedeklerinizi indirebilirsiniz.' },
  ]
})

const sectionRef = ref<HTMLElement>()
const openItem = ref<number | null>(null)

const toggleItem = (index: number) => {
  const currentAnswer = document.querySelector(`[data-answer="${openItem.value}"]`) as HTMLElement
  const newAnswer = document.querySelector(`[data-answer="${index}"]`) as HTMLElement
  
  if (openItem.value !== null && openItem.value !== index && currentAnswer) {
    gsap.to(currentAnswer, {
      height: 0,
      opacity: 0,
      duration: 0.25,
      ease: 'power2.inOut',
    })
  }

  if (openItem.value === index) {
    gsap.to(newAnswer, {
      height: 0,
      opacity: 0,
      duration: 0.25,
      ease: 'power2.inOut',
      onComplete: () => {
        openItem.value = null
      }
    })
  } else {
    openItem.value = index
    gsap.set(newAnswer, { height: 'auto', opacity: 1 })
    const height = newAnswer.offsetHeight
    gsap.fromTo(newAnswer, 
      { height: 0, opacity: 0 },
      { height, opacity: 1, duration: 0.35, ease: 'power2.out' }
    )
  }
}

onMounted(async () => {
  await nextTick()
  if (!sectionRef.value) return

  gsap.registerPlugin(ScrollTrigger)

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) return

  const header = sectionRef.value.querySelector('.section-header')
  if (header) {
    gsap.from(header.children, {
      opacity: 0,
      y: 20,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: header,
        start: 'top 85%',
      },
    })
  }

  const items = sectionRef.value.querySelectorAll('.faq-item')
  gsap.from(items, {
    opacity: 0,
    y: 30,
    stagger: 0.08,
    duration: 0.5,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: sectionRef.value.querySelector('.faq-list'),
      start: 'top 85%',
    },
  })
})
</script>

<template>
  <section id="faq" ref="sectionRef" class="section">
    <div class="container-sm">
      <div class="section-header">
        <span class="section-label">SSS</span>
        <h2 class="section-title">
          <span class="text-gradient">{{ title }}</span>
        </h2>
      </div>

      <div class="faq-list">
        <div
          v-for="(faq, index) in faqs"
          :key="index"
          :class="['faq-item', { open: openItem === index }]"
        >
          <button
            class="faq-question"
            :aria-expanded="openItem === index"
            @click="toggleItem(index)"
          >
            <span>{{ faq.question }}</span>
            <div class="faq-icon-wrapper">
              <svg
                :class="['faq-icon', { rotated: openItem === index }]"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </div>
          </button>
          <div :data-answer="index" class="faq-answer" :style="{ height: 0, opacity: 0, overflow: 'hidden' }">
            <p>{{ faq.answer }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
