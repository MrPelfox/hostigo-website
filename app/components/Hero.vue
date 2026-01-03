<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const heroRef = ref<HTMLElement>()
const panelsContainerRef = ref<HTMLElement>()
const visualRef = ref<HTMLElement>()
const pleskRef = ref<HTMLElement>()
const badgeRightRef = ref<HTMLElement>()
const measureRef = ref<HTMLElement>()
const serviceWrapperRef = ref<HTMLElement>()
const serviceMeasureRef = ref<HTMLElement>()

const rotatingTexts = ['Yüksek Performans', 'Düşük Gecikme', '7/24 Destek', 'NVMe SSD', '%99.9 Uptime']
const rotatingServices = ['Cloud Hosting', 'VPS Sunucu', 'Dedicated Server', 'Web Hosting', 'Game Server']
const currentTextIndex = ref(0)
const currentServiceIndex = ref(0)

const pleskMetrics = ref({
  diskUsed: 256,
  diskTotal: 'Unlimited',
  traffic: 1.2,
  trafficTotal: 'Unlimited'
})

const measureTextWidth = (text: string): number => {
  if (!measureRef.value) return 120
  measureRef.value.textContent = text
  return measureRef.value.offsetWidth
}

const measureServiceWidth = (text: string): number => {
  if (!serviceMeasureRef.value) return 150
  serviceMeasureRef.value.textContent = text
  return serviceMeasureRef.value.offsetWidth
}

const updateWidth = () => {
  const w = measureTextWidth(rotatingTexts[currentTextIndex.value])
  if (badgeRightRef.value) gsap.to(badgeRightRef.value, { width: w, duration: 0.3, ease: 'power2.out' })
}

const updateServiceWidth = () => {
  const w = measureServiceWidth(rotatingServices[currentServiceIndex.value])
  if (serviceWrapperRef.value) gsap.to(serviceWrapperRef.value, { width: w + 48, duration: 0.3, ease: 'power2.out' })
}

onMounted(async () => {
  await nextTick()
  if (!heroRef.value) return

  updateWidth()
  updateServiceWidth()

  // Hero content animations
  gsap.from(heroRef.value.querySelectorAll('[data-animate]'), {
    opacity: 0, y: 30, stagger: 0.1, duration: 0.8, ease: 'power3.out', delay: 0.2
  })

  // cPanel başlangıçta tam görünür olsun
  if (visualRef.value) {
    gsap.set(visualRef.value, { opacity: 1, scale: 1, y: 0 })
  }

  // Scroll-based panel switch animation with pinning
  // Panel sabit kalacak, scroll ettikçe Plesk yukarı kayacak
  if (panelsContainerRef.value && pleskRef.value && visualRef.value) {
    // Plesk başlangıçta tamamen aşağıda ve görünmez
    gsap.set(pleskRef.value, { 
      y: '100%',
      opacity: 0,
      force3D: true
    })
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: panelsContainerRef.value,
        start: 'top 80px',
        end: '+=100%',
        scrub: 0.3,
        pin: true,
        pinSpacing: true,
      }
    })
    
    // Plesk yukarı kayarken görünür olsun (merkeze gelsin)
    tl.to(pleskRef.value, {
      y: '-7.5%',
      opacity: 1,
      force3D: true,
      duration: 1
    }, 0)
    
    // cPanel aynı anda küçülsün ve soluklaşsın
    tl.to(visualRef.value, {
      scale: 0.9,
      opacity: 0.2,
      force3D: true,
      duration: 1
    }, 0)
  }

  // Rotating text intervals
  setInterval(() => {
    currentTextIndex.value = (currentTextIndex.value + 1) % rotatingTexts.length
    updateWidth()
  }, 2500)

  setInterval(() => {
    currentServiceIndex.value = (currentServiceIndex.value + 1) % rotatingServices.length
    updateServiceWidth()
  }, 3000)
})

onUnmounted(() => {
  ScrollTrigger.getAll().forEach(trigger => trigger.kill())
})
</script>

<template>
  <section ref="heroRef" class="hero">
    <span ref="measureRef" class="measure-text" aria-hidden="true"></span>
    
    <div class="hero-content">
      <div data-animate class="badge">
        <div class="badge-left">
          <span class="flag">🇩🇪</span>
          <span>Almanya Sunucuları Aktif</span>
        </div>
        <span class="badge-divider"></span>
        <div ref="badgeRightRef" class="badge-right">
          <Transition name="slide-up" mode="out-in">
            <span :key="currentTextIndex" class="rotating-text">{{ rotatingTexts[currentTextIndex] }}</span>
          </Transition>
        </div>
      </div>

      <h1 data-animate class="title">
        <span>Yüksek Performanslı</span>
        <span ref="serviceMeasureRef" class="service-measure" aria-hidden="true"></span>
        <span ref="serviceWrapperRef" class="service-wrapper">
          <Transition name="slide-service" mode="out-in">
            <span :key="currentServiceIndex" class="service-text">{{ rotatingServices[currentServiceIndex] }}</span>
          </Transition>
        </span>
      </h1>

      <p data-animate class="subtitle">
        Düşük gecikme, yüksek uptime ve 7/24 destek ile web projelerinizi bir üst seviyeye taşıyın.
      </p>

      <div data-animate class="cta-group">
        <button class="btn-primary">
          <span>Ücretsiz Dene</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </button>
        <button class="btn-secondary">Fiyatları Gör</button>
      </div>

      <div data-animate class="trust-row">
        <div class="trust-item">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          <span>%99.9 Uptime</span>
        </div>
        <div class="trust-divider"></div>
        <div class="trust-item">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          <span>DDoS Koruması</span>
        </div>
        <div class="trust-divider"></div>
        <div class="trust-item">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <span>7/24 Destek</span>
        </div>
      </div>
    </div>

    <!-- Panels Container - Sticky at bottom -->
    <div ref="panelsContainerRef" class="panels-container">
      <div class="panels-wrapper">
        <!-- cPanel Mockup (Base layer) -->
        <div ref="visualRef" class="panel-layer cpanel-layer">
          <div class="cpanel-mockup">
            <div class="cpanel-header">
              <div class="cpanel-logo">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="11" fill="#FF6C2C"/>
                  <circle cx="12" cy="12" r="6" fill="#1a1f2e"/>
                  <circle cx="12" cy="12" r="3" fill="#FF6C2C"/>
                </svg>
                <span>cPanel</span>
              </div>
              <div class="cpanel-search">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                <span>Search Tools (/)</span>
              </div>
              <div class="cpanel-header-right">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                <div class="cpanel-user">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </div>
              </div>
            </div>
            <div class="cpanel-body">
              <div class="cpanel-sidebar">
                <div class="sidebar-item active"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/></svg><span>Tools</span></div>
                <div class="sidebar-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg><span>Sitejet Builder</span></div>
                <div class="sidebar-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/></svg><span>Social Media</span></div>
                <div class="sidebar-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg><span>WordPress</span></div>
                <div class="sidebar-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg><span>SEO</span></div>
                <div class="sidebar-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><span>Site Quality</span></div>
              </div>
              <div class="cpanel-main">
                <h2 class="main-title">Tools</h2>
                <div class="cpanel-section">
                  <div class="section-header">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF6C2C" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                    <span>Email</span>
                    <svg class="chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
                  </div>
                  <div class="tools-grid">
                    <div class="tool-item"><div class="tool-icon orange"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div><span>Email Accounts</span></div>
                    <div class="tool-item"><div class="tool-icon orange"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/></svg></div><span>Forwarders</span></div>
                    <div class="tool-item"><div class="tool-icon orange"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></div><span>Email Routing</span></div>
                    <div class="tool-item"><div class="tool-icon orange"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 17H2a3 3 0 0 0 3-3V9a7 7 0 0 1 14 0v5a3 3 0 0 0 3 3zm-8.27 4a2 2 0 0 1-3.46 0"/></svg></div><span>Autoresponders</span></div>
                    <div class="tool-item"><div class="tool-icon orange"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/></svg></div><span>Default Address</span></div>
                    <div class="tool-item"><div class="tool-icon orange"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg></div><span>Mailing Lists</span></div>
                  </div>
                </div>
                <div class="cpanel-section">
                  <div class="section-header">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
                    <span>Files</span>
                    <svg class="chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
                  </div>
                  <div class="tools-grid">
                    <div class="tool-item"><div class="tool-icon blue"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg></div><span>File Manager</span></div>
                    <div class="tool-item"><div class="tool-icon blue"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg></div><span>Images</span></div>
                    <div class="tool-item"><div class="tool-icon blue"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div><span>Directory Privacy</span></div>
                    <div class="tool-item"><div class="tool-icon blue"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg></div><span>Disk Usage</span></div>
                    <div class="tool-item"><div class="tool-icon blue"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/></svg></div><span>Web Disk</span></div>
                    <div class="tool-item"><div class="tool-icon blue"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></div><span>Backup</span></div>
                  </div>
                </div>
              </div>
              <div class="cpanel-info">
                <div class="info-title">General Information</div>
                <div class="info-item"><span class="info-label">Current User</span><div class="info-value-box"><span>pelfox (pelfox.com)</span></div></div>
                <div class="info-item"><span class="info-label">Primary Domain</span><div class="info-value"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg><span>pelfox.com</span></div><button class="ssl-btn">SSL/TLS Status</button></div>
                <div class="info-item"><span class="info-label">Shared IP Address</span><span class="info-value-text">108.128.127.1</span></div>
                <div class="info-item"><span class="info-label">Home Directory</span><span class="info-value-text">/home/pelfox</span></div>
                <div class="info-item"><span class="info-label">Last Login IP</span><span class="info-value-text">10.67.17.196</span></div>
                <div class="monitoring-box"><div class="monitoring-header"><span>Site Quality Monitoring</span></div><p>We'll watch your site for you!</p><button class="monitoring-btn">Start Monitoring</button></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Plesk Mockup (Slides up over cPanel) -->
        <div ref="pleskRef" class="panel-layer plesk-layer">
          <div class="plesk-mockup">
            <div class="plesk-header">
              <div class="plesk-logo">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#52BBE6"/><path d="M7 8h10M7 12h10M7 16h6" stroke="white" stroke-width="2" stroke-linecap="round"/></svg>
                <span>plesk</span>
              </div>
              <div class="plesk-nav">
                <span class="plesk-nav-item active">Home</span>
                <span class="plesk-nav-item">Domains</span>
              </div>
            </div>
            <div class="plesk-body">
              <div class="plesk-sidebar">
                <div class="plesk-search"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg><span>Search...</span></div>
                <div class="plesk-menu">
                  <div class="plesk-menu-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg><span>Home</span></div>
                  <div class="plesk-menu-group">
                    <div class="plesk-menu-title">Hosting Services</div>
                    <div class="plesk-menu-item active"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg><span>Customers</span></div>
                    <div class="plesk-menu-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg><span>Resellers</span></div>
                    <div class="plesk-menu-item highlight"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/></svg><span>Domains</span></div>
                    <div class="plesk-menu-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg><span>Subscriptions</span></div>
                    <div class="plesk-menu-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg><span>Service Plans</span></div>
                  </div>
                  <div class="plesk-menu-group">
                    <div class="plesk-menu-title">Server Management</div>
                    <div class="plesk-menu-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="3"/></svg><span>Tools & Settings</span></div>
                    <div class="plesk-menu-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg><span>Health Monitoring</span></div>
                    <div class="plesk-menu-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg><span>Extensions</span></div>
                  </div>
                </div>
              </div>
              <div class="plesk-main">
                <div class="plesk-domain-header">
                  <div class="plesk-breadcrumb"><span>Home</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg><span>Domains</span></div>
                  <div class="plesk-domain-title"><span class="domain-name">pelfox.com</span><span class="domain-dots">...</span></div>
                  <div class="plesk-domain-info"><span>Website at <a href="#">httpdocs/nodejs/public/</a></span><span class="separator">|</span><span>IP: <strong>12.123.123.123</strong></span><span class="separator">|</span><span>User: <strong>admin</strong></span></div>
                  <div class="plesk-domain-actions"><a href="#" class="action-link">Hosting Settings</a><a href="#" class="action-link">Open</a><a href="#" class="action-link">Suspend</a><a href="#" class="action-link">Disable</a></div>
                </div>
                <div class="plesk-tools-section">
                  <div class="plesk-tools-grid">
                    <div class="plesk-tool"><div class="plesk-tool-icon blue"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/></svg></div><span>Web Hosting Access</span></div>
                    <div class="plesk-tool"><div class="plesk-tool-icon blue"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg></div><span>FTP Access</span></div>
                    <div class="plesk-tool"><div class="plesk-tool-icon blue"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="3"/></svg></div><span>Hosting Settings</span></div>
                    <div class="plesk-tool"><div class="plesk-tool-icon red"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77"/></svg></div><span>Git</span></div>
                    <div class="plesk-tool"><div class="plesk-tool-icon green"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div><span>Let's Encrypt</span></div>
                    <div class="plesk-tool"><div class="plesk-tool-icon green"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div><span>Node.js</span></div>
                    <div class="plesk-tool"><div class="plesk-tool-icon purple"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg></div><span>PHP Settings</span></div>
                    <div class="plesk-tool"><div class="plesk-tool-icon orange"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg></div><span>Apache & nginx</span></div>
                    <div class="plesk-tool"><div class="plesk-tool-icon blue"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg></div><span>File Manager</span></div>
                  </div>
                </div>
              </div>
              <div class="plesk-info">
                <div class="plesk-info-section">
                  <div class="plesk-info-title">Subscription Info</div>
                  <div class="plesk-info-item"><span class="label">Subscription:</span><span class="value link">www.pelfox.com</span></div>
                  <div class="plesk-info-item"><span class="label">Status:</span><span class="value status-active">● Active</span></div>
                  <div class="plesk-info-item"><span class="label">Subscriber:</span><span class="value link">admin</span></div>
                  <div class="plesk-info-stats">
                    <div class="plesk-stat"><span class="stat-label">Disk space: 0%</span><div class="stat-bar"><div class="stat-fill" style="width: 0%"></div></div></div>
                    <div class="plesk-stat-detail">{{ pleskMetrics.diskUsed }} MB used of {{ pleskMetrics.diskTotal }}</div>
                    <div class="plesk-stat"><span class="stat-label">Traffic: 0%</span><div class="stat-bar"><div class="stat-fill" style="width: 0%"></div></div></div>
                    <div class="plesk-stat-detail">{{ pleskMetrics.traffic }} MB/month used of {{ pleskMetrics.trafficTotal }}</div>
                  </div>
                  <a href="#" class="view-stats-link">View More Statistics</a>
                </div>
                <div class="plesk-info-section">
                  <div class="plesk-info-title">Additional Services</div>
                  <div class="plesk-service-item"><span class="bullet">•</span><span class="service-name">ServerShield by CloudFlare</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="hero-bg"></div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 120px 24px 85px;
  position: relative;
  overflow: visible;
  margin-bottom: 65px;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 80% 50% at 50% -20%, hsl(0 0% 15% / 0.5) 0%, transparent 50%);
  pointer-events: none;
}

.hero-content {
  max-width: 720px;
  text-align: center;
  position: relative;
  z-index: 1;
}

.measure-text, .service-measure {
  position: absolute;
  visibility: hidden;
  white-space: nowrap;
}

.measure-text { font-size: 0.8125rem; font-weight: 500; }
.service-measure { font-size: clamp(1.75rem, 4vw, 2.75rem); font-weight: 500; }

.badge {
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  background: hsl(0 0% 10%);
  border: 1px solid hsl(0 0% 18%);
  border-radius: 100px;
  font-size: 0.8125rem;
  color: hsl(0 0% 70%);
  margin-bottom: 32px;
}

.badge-left { display: flex; align-items: center; gap: 8px; }
.flag { font-size: 1rem; }
.badge-divider { width: 1px; height: 16px; background: hsl(0 0% 25%); margin: 0 14px; }
.badge-right { height: 20px; display: flex; align-items: center; overflow: hidden; }
.rotating-text { white-space: nowrap; color: hsl(0 0% 90%); font-weight: 500; }

.slide-up-enter-active { transition: all 0.4s ease; }
.slide-up-leave-active { transition: all 0.25s ease; }
.slide-up-enter-from { opacity: 0; transform: translateY(12px); filter: blur(4px); }
.slide-up-leave-to { opacity: 0; transform: translateY(-12px); filter: blur(4px); }

.slide-service-enter-active, .slide-service-leave-active { transition: all 0.35s ease; }
.slide-service-enter-from { opacity: 0; transform: translateY(16px); filter: blur(4px); }
.slide-service-leave-to { opacity: 0; transform: translateY(-16px); filter: blur(4px); }

.title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: clamp(1.5rem, 3.5vw, 2.5rem);
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin-bottom: 24px;
  white-space: nowrap;
  background: linear-gradient(180deg, hsl(0 0% 100%) 0%, hsl(0 0% 50%) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.service-wrapper {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 24px;
  background: linear-gradient(135deg, hsl(0 0% 10%) 0%, hsl(0 0% 6%) 100%);
  border-radius: 10px;
  overflow: hidden;
}

.service-wrapper::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 10px;
  padding: 1px;
  background: linear-gradient(180deg, hsl(0 0% 30%), hsl(0 0% 12%));
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}

.service-text {
  white-space: nowrap;
  background: linear-gradient(180deg, hsl(0 0% 100%) 0%, hsl(0 0% 70%) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  font-size: 1.0625rem;
  line-height: 1.7;
  color: hsl(0 0% 45%);
  margin-bottom: 36px;
  max-width: 480px;
  margin-inline: auto;
}

.cta-group {
  display: flex;
  gap: 14px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 48px;
}

.trust-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-bottom: 32px;
}

.trust-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8125rem;
  color: hsl(0 0% 40%);
}

.trust-item svg { color: hsl(0 0% 35%); }
.trust-divider { width: 4px; height: 4px; background: hsl(0 0% 20%); border-radius: 50%; }

/* Panels Container - Scroll Animation */
.panels-container {
  position: relative;
  width: 100%;
  max-width: 900px;
  z-index: 1;
  height: 80vh;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 20px;
}

.panels-wrapper {
  position: relative;
  width: 100%;
  height: 420px;
  overflow: visible;
  border-radius: 12px;
  perspective: 1000px;
  transform-style: preserve-3d;
}

.panel-layer {
  position: absolute;
  will-change: transform, opacity;
  backface-visibility: hidden;
  transform: translateZ(0);
}

.cpanel-layer {
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  transition: opacity 0.1s ease-out;
}

.plesk-layer {
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 110%;
  height: 115%;
  z-index: 2;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.5);
}

/* cPanel Styles */
.cpanel-mockup {
  position: relative;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 25px 80px -12px hsl(0 0% 0% / 0.5);
  height: 100%;
}

.cpanel-header {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 10px 20px;
  background: linear-gradient(180deg, #FF6C2C 0%, #E55A1B 100%);
}

.cpanel-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  color: white;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.cpanel-search {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  background: rgba(255,255,255,0.2);
  border-radius: 4px;
  color: rgba(255,255,255,0.8);
  font-size: 0.6875rem;
  flex: 1;
  max-width: 200px;
}

.cpanel-header-right {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: auto;
  color: white;
}

.cpanel-user { display: flex; align-items: center; gap: 6px; color: white; }

.cpanel-body {
  display: flex;
  height: calc(100% - 44px);
  background: #f5f5f5;
}

.cpanel-sidebar {
  width: 120px;
  background: #2d3748;
  padding: 12px 0;
  flex-shrink: 0;
  overflow-y: auto;
}

.sidebar-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  color: #a0aec0;
  font-size: 0.6875rem;
  cursor: pointer;
  transition: all 0.2s;
}

.sidebar-item:hover { background: rgba(255,255,255,0.05); color: white; }
.sidebar-item.active { background: rgba(255,108,44,0.2); color: #FF6C2C; }

.cpanel-main {
  flex: 1;
  padding: 16px 20px;
  overflow-y: auto;
}

.main-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
}

.cpanel-section { margin-bottom: 20px; }

.section-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 8px;
  border-bottom: 2px solid #e0e0e0;
  margin-bottom: 12px;
}

.section-header span { font-size: 0.75rem; font-weight: 600; color: #333; }
.section-header .chevron { margin-left: auto; color: #999; }

.tools-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 10px;
}

.tool-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px 6px;
  background: white;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
  cursor: pointer;
  transition: all 0.2s;
}

.tool-item:hover {
  border-color: #FF6C2C;
  box-shadow: 0 2px 8px rgba(255, 108, 44, 0.15);
}

.tool-icon {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tool-icon.orange { background: #fff3e0; color: #FF6C2C; }
.tool-icon.blue { background: #e3f2fd; color: #1976d2; }

.tool-item span { font-size: 0.5625rem; color: #333; text-align: center; line-height: 1.3; }

.cpanel-info {
  width: 180px;
  background: white;
  border-left: 1px solid #e0e0e0;
  padding: 14px;
  flex-shrink: 0;
  overflow-y: auto;
}

.info-title {
  font-size: 0.6875rem;
  font-weight: 600;
  color: #333;
  padding-bottom: 8px;
  border-bottom: 2px solid #e0e0e0;
  margin-bottom: 12px;
}

.info-item { margin-bottom: 10px; }
.info-label { display: block; font-size: 0.5625rem; color: #666; margin-bottom: 2px; }
.info-value-box { font-size: 0.625rem; color: #333; padding: 4px 8px; background: #f5f5f5; border-radius: 4px; }
.info-value { display: flex; align-items: center; gap: 4px; font-size: 0.625rem; color: #52BBE6; }
.info-value-text { font-size: 0.625rem; color: #333; }
.ssl-btn { margin-top: 4px; padding: 4px 8px; font-size: 0.5625rem; background: #52BBE6; color: white; border: none; border-radius: 4px; cursor: pointer; }

.monitoring-box {
  margin-top: 16px;
  padding: 10px;
  background: #f0f9ff;
  border-radius: 6px;
  border: 1px solid #bae6fd;
}

.monitoring-header { font-size: 0.625rem; font-weight: 600; color: #0369a1; margin-bottom: 4px; }
.monitoring-box p { font-size: 0.5625rem; color: #666; margin-bottom: 8px; }
.monitoring-btn { width: 100%; padding: 6px; font-size: 0.5625rem; background: #0ea5e9; color: white; border: none; border-radius: 4px; cursor: pointer; }

/* Plesk Styles */
.plesk-mockup {
  position: relative;
  background: hsl(0 0% 98%);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 40px 100px -20px hsl(0 0% 0% / 0.7);
  height: 100%;
  width: 100%;
}

.plesk-header {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 8px 16px;
  background: #2c3e50;
}

.plesk-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  color: white;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.plesk-nav { display: flex; gap: 4px; }
.plesk-nav-item { padding: 6px 12px; font-size: 0.6875rem; color: hsl(0 0% 70%); border-radius: 4px; cursor: default; }
.plesk-nav-item.active { background: hsl(0 0% 100% / 0.1); color: white; }

.plesk-body { display: flex; height: calc(100% - 40px); }

.plesk-sidebar {
  width: 140px;
  background: #34495e;
  padding: 12px 0;
  flex-shrink: 0;
  overflow-y: auto;
}

.plesk-search {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 10px 12px;
  padding: 6px 10px;
  background: hsl(0 0% 100% / 0.1);
  border-radius: 4px;
  color: hsl(0 0% 60%);
  font-size: 0.625rem;
}

.plesk-menu { display: flex; flex-direction: column; }
.plesk-menu-group { margin-top: 8px; }
.plesk-menu-title { padding: 8px 14px 4px; font-size: 0.5625rem; color: hsl(0 0% 50%); text-transform: uppercase; letter-spacing: 0.5px; }
.plesk-menu-item { display: flex; align-items: center; gap: 8px; padding: 7px 14px; font-size: 0.625rem; color: hsl(0 0% 75%); cursor: default; }
.plesk-menu-item.active { background: #52BBE6; color: white; }
.plesk-menu-item.highlight { background: #52BBE6; color: white; }
.plesk-menu-item svg { flex-shrink: 0; }

.plesk-main {
  flex: 1;
  background: #f5f5f5;
  padding: 0;
  overflow-y: auto;
}

.plesk-domain-header {
  background: white;
  padding: 12px 16px;
  border-bottom: 1px solid #e0e0e0;
}

.plesk-breadcrumb { display: flex; align-items: center; gap: 4px; font-size: 0.625rem; color: #666; margin-bottom: 8px; }
.plesk-domain-title { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
.domain-name { font-size: 0.9375rem; font-weight: 600; color: #333; }
.domain-dots { color: #999; font-size: 0.75rem; }
.plesk-domain-info { font-size: 0.5625rem; color: #666; margin-bottom: 8px; }
.plesk-domain-info a { color: #52BBE6; text-decoration: none; }
.plesk-domain-info strong { color: #333; }
.plesk-domain-info .separator { margin: 0 6px; color: #ccc; }
.plesk-domain-actions { display: flex; gap: 12px; }
.action-link { font-size: 0.5625rem; color: #52BBE6; text-decoration: none; }

.plesk-tools-section { padding: 14px; }

.plesk-tools-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.plesk-tool {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: white;
  border-radius: 4px;
  cursor: default;
}

.plesk-tool-icon {
  width: 28px;
  height: 28px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.plesk-tool-icon.blue { background: #e3f2fd; color: #1976d2; }
.plesk-tool-icon.red { background: #ffebee; color: #d32f2f; }
.plesk-tool-icon.green { background: #e8f5e9; color: #388e3c; }
.plesk-tool-icon.purple { background: #f3e5f5; color: #7b1fa2; }
.plesk-tool-icon.orange { background: #fff3e0; color: #f57c00; }

.plesk-tool span { font-size: 0.625rem; color: #333; }

.plesk-info {
  width: 160px;
  background: white;
  border-left: 1px solid #e0e0e0;
  padding: 12px;
  flex-shrink: 0;
  overflow-y: auto;
}

.plesk-info-section { margin-bottom: 16px; }
.plesk-info-title { font-size: 0.6875rem; font-weight: 600; color: #333; margin-bottom: 10px; padding-bottom: 6px; border-bottom: 1px solid #eee; }
.plesk-info-item { display: flex; flex-direction: column; gap: 1px; margin-bottom: 8px; }
.plesk-info-item .label { font-size: 0.5625rem; color: #666; }
.plesk-info-item .value { font-size: 0.625rem; color: #333; }
.plesk-info-item .value.link { color: #52BBE6; }
.plesk-info-item .value.status-active { color: #4caf50; }

.plesk-info-stats { margin-top: 12px; }
.plesk-stat { margin-bottom: 4px; }
.plesk-stat .stat-label { font-size: 0.5625rem; color: #666; }
.plesk-stat .stat-bar { height: 4px; background: #e0e0e0; border-radius: 2px; margin-top: 3px; overflow: hidden; }
.plesk-stat .stat-fill { height: 100%; background: #52BBE6; border-radius: 2px; }
.plesk-stat-detail { font-size: 0.5rem; color: #999; margin-bottom: 8px; }
.view-stats-link { font-size: 0.5625rem; color: #52BBE6; text-decoration: none; display: block; margin-top: 8px; }
.plesk-service-item { display: flex; align-items: center; gap: 6px; font-size: 0.5625rem; }
.plesk-service-item .bullet { color: #52BBE6; }
.plesk-service-item .service-name { color: #52BBE6; }

/* Responsive */
@media (max-width: 900px) {
  .tools-grid { grid-template-columns: repeat(4, 1fr); }
  .cpanel-info { display: none; }
  .plesk-info { display: none; }
  .plesk-tools-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .hero { padding: 100px 16px 0; }
  .trust-row { flex-wrap: wrap; gap: 12px; }
  .trust-divider { display: none; }
  .cpanel-sidebar { display: none; }
  .plesk-sidebar { display: none; }
  .tools-grid { grid-template-columns: repeat(3, 1fr); }
  .panels-wrapper { height: 350px; }
}

@media (max-width: 480px) {
  .title { flex-wrap: wrap; }
  .panels-container { display: none; }
}
</style>
