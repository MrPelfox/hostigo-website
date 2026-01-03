<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

useSeoMeta({
  title: 'Alan Adı Kayıt | HostiGo',
  description: 'Uygun fiyatlı alan adı kayıt ve transfer hizmetleri. .com, .net, .org ve daha fazlası.',
})

const gridRef = ref<HTMLElement>()
const searchQuery = ref('')

const popularDomains = [
  { ext: '.com', price: 149, oldPrice: 199 },
  { ext: '.net', price: 129, oldPrice: 169 },
  { ext: '.org', price: 139, oldPrice: 179 },
  { ext: '.io', price: 449, oldPrice: 549 },
  { ext: '.dev', price: 179, oldPrice: 229 },
  { ext: '.app', price: 199, oldPrice: 249 },
  { ext: '.com.tr', price: 99, oldPrice: 149 },
  { ext: '.co', price: 299, oldPrice: 399 },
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
  <div>
    <PageHero
      badge="Domain"
      badge-icon="globe"
      title="Alan Adı Kayıt"
      highlight="Markanızı Koruyun"
      description="Hayalinizdeki alan adını hemen kaydedin. Uygun fiyatlar ve ücretsiz WHOIS gizliliği."
    >
      <template #actions>
        <div class="search-box">
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Hayalinizdeki alan adını arayın..."
            class="input search-input"
          />
          <button class="btn-primary search-btn">Ara</button>
        </div>
      </template>
    </PageHero>
    
    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-label">Fiyatlar</span>
          <h2 class="section-title">
            <span class="text-gradient">Popüler Uzantılar</span>
          </h2>
          <p class="section-desc">En popüler domain uzantıları için uygun fiyatlar.</p>
        </div>
        
        <div ref="gridRef" class="grid-4">
          <div v-for="domain in popularDomains" :key="domain.ext" class="card domain-card">
            <span class="domain-ext">{{ domain.ext }}</span>
            <div class="card-price">
              <span class="domain-old-price">₺{{ domain.oldPrice }}</span>
              <span class="card-price-value domain-price">₺{{ domain.price }}</span>
              <span class="card-price-period">/yıl</span>
            </div>
            <button class="card-cta">Kaydet</button>
          </div>
        </div>
      </div>
    </section>
    
    <FeatureGrid
      title="Alan Adı Özellikleri"
      subtitle="Dahil Özellikler"
      :features="[
        { icon: 'eye-off', title: 'WHOIS Gizliliği', description: 'Kişisel bilgileriniz ücretsiz olarak gizlenir.' },
        { icon: 'lock', title: 'Transfer Kilidi', description: 'İzinsiz transferlere karşı koruma.' },
        { icon: 'mail', title: 'E-posta Yönlendirme', description: 'Ücretsiz e-posta yönlendirme hizmeti.' },
        { icon: 'globe', title: 'DNS Yönetimi', description: 'Gelişmiş DNS kayıt yönetimi.' },
        { icon: 'refresh', title: 'Otomatik Yenileme', description: 'Alan adınızı kaybetmeyin.' },
        { icon: 'headphones', title: '7/24 Destek', description: 'Teknik destek her zaman yanınızda.' },
      ]"
    />
    
    <FAQAccordion
      title="Sıkça Sorulan Sorular"
      :faqs="[
        { question: 'Alan adı kaydı ne kadar sürer?', answer: 'Ödeme onayından sonra alan adınız anında aktif olur. DNS yayılımı 24-48 saat sürebilir.' },
        { question: 'Alan adımı transfer edebilir miyim?', answer: 'Evet, mevcut alan adınızı kolayca bize transfer edebilirsiniz. Transfer ücretsizdir.' },
        { question: 'WHOIS gizliliği nedir?', answer: 'Alan adı kayıt bilgilerinizin herkese açık WHOIS veritabanında gizlenmesidir.' },
        { question: 'Hangi ödeme yöntemlerini kabul ediyorsunuz?', answer: 'Kredi kartı, banka havalesi ve PayPal ile ödeme yapabilirsiniz.' },
      ]"
    />
  </div>
</template>
