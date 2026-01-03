<script setup lang="ts">
import { germanyPlans } from '~/data/serverPlans'

useSeoMeta({
  title: 'Almanya Sunucu | HostiGo',
  description: 'Avrupa lokasyonlu, düşük gecikmeli ve yüksek bant genişlikli Almanya sunucu çözümleri.',
})
</script>

<template>
  <div>
    <PageHero
      badge="Frankfurt, Almanya"
      badge-icon="flag"
      title="Almanya Sunucu"
      highlight="Avrupa Altyapısı"
      description="Avrupa'nın kalbinde, düşük gecikme ve yüksek bant genişliği ile güvenilir sunucu hizmetleri."
    />
    
    <PricingList :data="germanyPlans" />
    
    <FeatureGrid
      title="Neden Almanya Lokasyonu?"
      subtitle="Özellikler"
      :features="[
        { icon: 'globe', title: 'Merkezi Konum', description: 'Avrupa ve Türkiye\'ye düşük gecikme süresi.' },
        { icon: 'zap', title: '1 Gbps Bağlantı', description: 'Yüksek bant genişliği ile hızlı veri transferi.' },
        { icon: 'shield', title: 'GDPR Uyumlu', description: 'Avrupa veri koruma standartlarına tam uyum.' },
        { icon: 'server', title: 'Tier 3+ Datacenter', description: '%99.99 uptime garantili veri merkezi.' },
        { icon: 'lock', title: 'DDoS Koruması', description: '1 Tbps+ DDoS koruma kapasitesi.' },
        { icon: 'clock', title: '7/24 Monitoring', description: 'Kesintisiz izleme ve proaktif müdahale.' },
      ]"
    />
    
    <FAQAccordion
      title="Sıkça Sorulan Sorular"
      :faqs="[
        { question: 'Almanya sunucu Türkiye\'den ne kadar hızlı?', answer: 'Frankfurt lokasyonumuzdan Türkiye\'ye ortalama 30-45ms ping süresi sunuyoruz.' },
        { question: 'GDPR uyumluluğu ne anlama geliyor?', answer: 'Verileriniz Avrupa Birliği veri koruma yasalarına uygun şekilde saklanır ve işlenir.' },
        { question: 'Hangi ödeme yöntemlerini kabul ediyorsunuz?', answer: 'Kredi kartı, banka havalesi, PayPal ve kripto para ile ödeme yapabilirsiniz.' },
        { question: 'Sunucu taşıma hizmeti var mı?', answer: 'Evet, mevcut sunucunuzu ücretsiz olarak Almanya lokasyonumuza taşıyoruz.' },
      ]"
    />
  </div>
</template>
