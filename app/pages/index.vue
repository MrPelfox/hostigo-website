<script setup lang="ts">
useSeoMeta({
  title: 'HostiGo - Yüksek Performanslı Cloud Hosting',
  description: 'NVMe SSD, %99.9 uptime garantisi ve 7/24 destek ile web projelerinizi güçlendirin. Türkiye ve Avrupa lokasyonları.',
  ogTitle: 'HostiGo - Yüksek Performanslı Cloud Hosting',
  ogDescription: 'NVMe SSD, %99.9 uptime garantisi ve 7/24 destek ile web projelerinizi güçlendirin.',
  ogImage: '/og-image.png',
  twitterCard: 'summary_large_image',
})

useSchemaOrg([
  defineWebSite({ name: 'HostiGo' }),
  defineWebPage(),
])
</script>

<template>
  <div>
    <Hero />
    
    <StatsSection />

    <GlobalNetwork />

    <FeatureGrid />
    <PricingGrid />
    <FAQAccordion />

    <section class="cta-section">
      <div class="cta-container">
        <h2 class="cta-title">
          <span class="text-gradient">Hemen Başlayın</span>
        </h2>
        <p class="cta-desc">
          14 gün ücretsiz deneyin. Kredi kartı gerekmez.
        </p>
        <div class="cta-group">
          <button class="btn-primary">Ücretsiz Hesap Oluştur</button>
          <button class="btn-secondary">Satış Ekibiyle Konuş</button>
        </div>
      </div>
    </section>
  </div>
</template>
