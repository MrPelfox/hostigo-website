<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const sectionRef = ref<HTMLElement>()
const globeContainer = ref<HTMLElement>()
let globeInstance: any = null

// Server locations with ping values
const servers = [
  { id: 'frankfurt', name: 'Frankfurt', country: 'Almanya', lat: 50.1109, lng: 8.6821, ping: 12 },
  { id: 'brussels', name: 'Brüksel', country: 'Belçika', lat: 51.5, lng: 1.5, ping: 18 },
  { id: 'istanbul', name: 'İstanbul', country: 'Türkiye', lat: 41.0082, lng: 28.9784, ping: 8 },
]

// HTML for custom labels with ping - compact version
const createLabelHtml = (server: typeof servers[0]) => `
  <div style="
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 5px 8px;
    background: rgba(0,0,0,0.9);
    border: 1px solid rgba(255,255,255,0.15);
    border-radius: 6px;
    backdrop-filter: blur(8px);
    white-space: nowrap;
    transform: translateX(-50%);
  ">
    <span style="
      width: 5px;
      height: 5px;
      background: #fff;
      border-radius: 50%;
      flex-shrink: 0;
    "></span>
    <span style="
      font-size: 9px;
      font-weight: 500;
      color: #fff;
    ">${server.name}</span>
    <span style="
      font-size: 8px;
      color: rgba(255,255,255,0.5);
      padding-left: 4px;
      border-left: 1px solid rgba(255,255,255,0.15);
    ">${server.ping}ms</span>
  </div>
`

// Points data for globe
const pointsData = servers.map(server => ({
  lat: server.lat,
  lng: server.lng,
  size: 0.8,
  color: '#ffffff',
}))

// HTML Labels data
const htmlLabelsData = servers.map(server => ({
  lat: server.lat,
  lng: server.lng,
  html: createLabelHtml(server),
}))

// Arcs between servers
const arcsData = [
  { startLat: 50.1109, startLng: 8.6821, endLat: 50.8503, endLng: 4.3517 },
  { startLat: 50.8503, startLng: 4.3517, endLat: 41.0082, endLng: 28.9784 },
  { startLat: 41.0082, startLng: 28.9784, endLat: 50.1109, endLng: 8.6821 },
]

// Rings data for pulse effect
const ringsData = servers.map(server => ({
  lat: server.lat,
  lng: server.lng,
  maxR: 3,
  propagationSpeed: 2,
  repeatPeriod: 1500,
}))

onMounted(async () => {
  await nextTick()
  if (!sectionRef.value || !globeContainer.value) return

  gsap.registerPlugin(ScrollTrigger)
  
  // Animate content
  gsap.from(sectionRef.value.querySelectorAll('[data-animate]'), {
    opacity: 0,
    y: 30,
    stagger: 0.1,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top 80%',
    },
  })

  // Initialize globe only on client
  if (import.meta.client) {
    const Globe = (await import('globe.gl')).default
    
    const width = globeContainer.value.clientWidth
    const height = 550

    globeInstance = Globe()
      .width(width)
      .height(height)
      .backgroundColor('rgba(0,0,0,0)')
      .globeImageUrl('//unpkg.com/three-globe/example/img/earth-dark.jpg')
      .showAtmosphere(true)
      .atmosphereColor('#ffffff')
      .atmosphereAltitude(0.1)
      .showGraticules(true)
      // Points
      .pointsData(pointsData)
      .pointAltitude(0.02)
      .pointColor('color')
      .pointRadius('size')
      // HTML Labels
      .htmlElementsData(htmlLabelsData)
      .htmlLat('lat')
      .htmlLng('lng')
      .htmlElement(d => {
        const el = document.createElement('div')
        el.innerHTML = (d as any).html
        el.style.pointerEvents = 'none'
        return el
      })
      .htmlAltitude(0.05)
      // Arcs
      .arcsData(arcsData)
      .arcColor(() => ['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.8)'])
      .arcAltitude(0.1)
      .arcStroke(0.6)
      .arcDashLength(0.5)
      .arcDashGap(0.2)
      .arcDashAnimateTime(1200)
      // Rings
      .ringsData(ringsData)
      .ringColor(() => (t: number) => `rgba(255,255,255,${1 - t})`)
      .ringMaxRadius('maxR')
      .ringPropagationSpeed('propagationSpeed')
      .ringRepeatPeriod('repeatPeriod')
      (globeContainer.value)

    // Set initial position - focused on Europe/Turkey region
    globeInstance.pointOfView({ lat: 46, lng: 18, altitude: 1.4 })

    // Auto-rotate slowly
    globeInstance.controls().autoRotate = true
    globeInstance.controls().autoRotateSpeed = 0.3
    globeInstance.controls().enableZoom = false
  }
})

onUnmounted(() => {
  if (globeInstance) {
    globeInstance._destructor?.()
  }
})
</script>

<template>
  <section ref="sectionRef" class="global-section">
    <div class="container">
      <div class="content-grid">
        <!-- Globe -->
        <div data-animate class="globe-wrapper">
          <ClientOnly>
            <div ref="globeContainer" class="globe-container" />
          </ClientOnly>
        </div>

        <!-- Content -->
        <div class="content">
          <span data-animate class="section-label">Global Altyapı</span>
          <h2 data-animate class="section-title">
            <span class="text-gradient">Dünya Genelinde</span>
            <br />
            Yüksek Performans
          </h2>
          <p data-animate class="section-desc">
            Stratejik konumlardaki veri merkezlerimiz ile kullanıcılarınıza en yakın noktadan hizmet verin. 
            Düşük gecikme, yüksek hız.
          </p>
          
          <div data-animate class="server-list">
            <div v-for="server in servers" :key="server.id" class="server-item">
              <div class="server-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                  <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                  <line x1="6" y1="6" x2="6.01" y2="6"></line>
                  <line x1="6" y1="18" x2="6.01" y2="18"></line>
                </svg>
              </div>
              <div class="server-info">
                <span class="server-name">{{ server.name }}</span>
                <span class="server-country">{{ server.country }}</span>
              </div>
              <div class="server-ping">
                <span class="ping-dot" />
                {{ server.ping }}ms
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.global-section {
  padding: 100px 24px;
  overflow: hidden;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.content-grid {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 32px;
  align-items: center;
}

/* Globe */
.globe-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.globe-container {
  width: 100%;
  max-width: 650px;
  height: 550px;
}

.globe-container :deep(canvas) {
  cursor: grab;
}

.globe-container :deep(canvas:active) {
  cursor: grabbing;
}

/* Content */
.content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.section-label {
  display: inline-block;
  width: fit-content;
  padding: 6px 12px;
  background: hsl(0 0% 10%);
  border: 1px solid hsl(0 0% 15%);
  border-radius: 100px;
  font-size: 0.75rem;
  font-weight: 500;
  color: hsl(0 0% 60%);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.section-title {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 700;
  color: white;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.text-gradient {
  background: linear-gradient(180deg, hsl(0 0% 100%) 0%, hsl(0 0% 55%) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.section-desc {
  font-size: 1rem;
  color: hsl(0 0% 50%);
  line-height: 1.6;
  max-width: 400px;
}

/* Server list */
.server-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 16px;
}

.server-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  background: hsl(0 0% 8%);
  border-radius: 12px;
  transition: background 0.2s ease;
}

.server-item::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 12px;
  padding: 1px;
  background: linear-gradient(180deg, hsl(0 0% 25%), hsl(0 0% 10%));
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  transition: background 0.2s ease;
}

.server-item:hover::before {
  background: linear-gradient(180deg, hsl(0 0% 35%), hsl(0 0% 15%));
}

.server-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: hsl(0 0% 12%);
  border-radius: 10px;
  color: hsl(0 0% 50%);
}

.server-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.server-name {
  font-size: 0.9375rem;
  font-weight: 500;
  color: hsl(0 0% 90%);
}

.server-country {
  font-size: 0.8125rem;
  color: hsl(0 0% 45%);
}

.server-ping {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  background: hsl(0 0% 12%);
  border-radius: 8px;
  font-size: 0.8125rem;
  font-weight: 500;
  color: hsl(0 0% 80%);
}

.ping-dot {
  width: 6px;
  height: 6px;
  background: hsl(0 0% 80%);
  border-radius: 50%;
  animation: pingPulse 1.5s ease-in-out infinite;
}

@keyframes pingPulse {
  0%, 100% { 
    opacity: 1;
    transform: scale(1);
  }
  50% { 
    opacity: 0.5;
    transform: scale(0.8);
  }
}

/* Responsive */
@media (max-width: 1000px) {
  .content-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  
  .globe-wrapper {
    order: -1;
  }
  
  .globe-container {
    height: 450px;
  }
  
  .content {
    text-align: center;
    align-items: center;
  }
  
  .section-desc {
    max-width: 100%;
  }
  
  .server-list {
    width: 100%;
    max-width: 400px;
  }
}

@media (max-width: 480px) {
  .globe-container {
    height: 350px;
  }
}
</style>
