<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

useSeoMeta({
  title: 'Oyun Sunucuları | HostiGo',
  description: 'FiveM, Rust, ARK, Valheim ve daha fazlası için özel yapılandırılabilir oyun sunucuları.',
})

const gridRef = ref<HTMLElement>()

const games = [
  { name: 'FiveM', icon: 'car', desc: 'GTA V roleplay sunucuları', price: 149 },
  { name: 'Rust', icon: 'home', desc: 'Survival oyun sunucuları', price: 129 },
  { name: 'ARK', icon: 'box', desc: 'Dinozor survival sunucuları', price: 179 },
  { name: 'Valheim', icon: 'shield', desc: 'Viking survival sunucuları', price: 99 },
  { name: 'Terraria', icon: 'globe', desc: '2D sandbox sunucuları', price: 79 },
  { name: 'Garry\'s Mod', icon: 'tool', desc: 'Sandbox oyun sunucuları', price: 89 },
  { name: 'Team Fortress 2', icon: 'crosshair', desc: 'TF2 sunucuları', price: 69 },
  { name: 'Palworld', icon: 'heart', desc: 'Pal yakalama sunucuları', price: 149 },
]

const gameIcons: Record<string, string> = {
  car: 'M16 3h-2l-2 3h-4L6 3H4L2 8v8h2v3h4v-3h8v3h4v-3h2V8l-2-5zM5.5 14a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm13 0a1.5 1.5 0 110-3 1.5 1.5 0 010 3z',
  home: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z',
  box: 'M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  globe: 'M12 2a10 10 0 100 20 10 10 0 000-20zM2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z',
  tool: 'M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z',
  crosshair: 'M12 2v4M12 18v4M2 12h4M18 12h4M12 12m-8 0a8 8 0 1016 0 8 8 0 10-16 0',
  heart: 'M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z',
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
      badge="Oyun"
      badge-icon="gamepad"
      title="Diğer Oyun Sunucuları"
      highlight="Tüm Oyunlar"
      description="FiveM, Rust, ARK ve daha fazlası için yüksek performanslı oyun sunucuları."
    />
    
    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-label">Oyunlar</span>
          <h2 class="section-title">
            <span class="text-gradient">Desteklenen Oyunlar</span>
          </h2>
          <p class="section-desc">İstediğiniz oyunu seçin, biz kuralım.</p>
        </div>
        
        <div ref="gridRef" class="grid-4">
          <div v-for="game in games" :key="game.name" class="card game-card">
            <div class="card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path :d="gameIcons[game.icon]" />
              </svg>
            </div>
            <h3 class="card-title">{{ game.name }}</h3>
            <p class="card-desc">{{ game.desc }}</p>
            <div class="card-price">
              <span class="card-price-value">₺{{ game.price }}</span>
              <span class="card-price-period">/ay'dan</span>
            </div>
            <button class="card-cta">Sipariş Ver</button>
          </div>
        </div>
      </div>
    </section>
    
    <FeatureGrid
      title="Oyun Sunucusu Özellikleri"
      subtitle="Özellikler"
      :features="[
        { icon: 'cpu', title: 'Yüksek Performans', description: 'Oyunlar için optimize edilmiş donanım.' },
        { icon: 'zap', title: 'Düşük Ping', description: 'Almanya ve Türkiye lokasyonları.' },
        { icon: 'shield', title: 'DDoS Koruması', description: 'Kesintisiz oyun deneyimi.' },
        { icon: 'terminal', title: 'Tam Kontrol', description: 'FTP, SFTP ve konsol erişimi.' },
        { icon: 'package', title: 'Mod Desteği', description: 'Tüm popüler modlar desteklenir.' },
        { icon: 'headphones', title: '7/24 Destek', description: 'Oyun uzmanlarından destek.' },
      ]"
    />
    
    <FAQAccordion
      title="Sıkça Sorulan Sorular"
      :faqs="[
        { question: 'Hangi oyunları destekliyorsunuz?', answer: 'Minecraft, CS2, FiveM, Rust, ARK, Valheim, Terraria ve daha birçok oyunu destekliyoruz. Listede olmayan oyunlar için bizimle iletişime geçin.' },
        { question: 'Mod ve plugin yükleyebilir miyim?', answer: 'Evet, tüm sunucularda mod ve plugin desteği mevcuttur.' },
        { question: 'Sunucu ne kadar sürede kurulur?', answer: 'Ödeme onayından sonra sunucunuz anında kurulur.' },
        { question: 'Özel konfigürasyon yapılabilir mi?', answer: 'Evet, ihtiyaçlarınıza göre özel sunucu konfigürasyonu yapabiliriz.' },
      ]"
    />
  </div>
</template>
