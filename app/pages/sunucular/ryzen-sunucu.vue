<script setup lang="ts">
import { ryzenPlans } from '~/data/serverPlans'

useSeoMeta({
  title: 'Ryzen Sunucu | HostiGo',
  description: 'AMD Ryzen işlemcilerle yüksek frekanslı, maksimum performanslı sunucu çözümleri.',
})
</script>

<template>
  <div>
    <PageHero
      badge="AMD Ryzen 9"
      badge-icon="cpu"
      title="Ryzen Sunucu"
      highlight="Maksimum Performans"
      description="Yüksek frekanslı AMD Ryzen işlemcilerle oyun sunucuları ve yoğun iş yükleri için ideal performans."
    />
    
    <PricingList :data="ryzenPlans" />
    
    <FeatureGrid
      title="Ryzen Sunucu Özellikleri"
      subtitle="Neden Ryzen?"
      :features="[
        { icon: 'cpu', title: 'AMD Ryzen 9 7950X', description: '5.7 GHz boost frekansı ile üstün tek çekirdek performansı.' },
        { icon: 'zap', title: 'DDR5 RAM', description: 'Yeni nesil DDR5 bellek ile hızlı veri erişimi.' },
        { icon: 'hard-drive', title: 'NVMe Gen4 SSD', description: '7000 MB/s okuma hızı ile ultra hızlı depolama.' },
        { icon: 'activity', title: 'Düşük Gecikme', description: 'Oyun sunucuları için optimize edilmiş düşük ping.' },
        { icon: 'shield', title: 'DDoS Koruması', description: 'Gelişmiş koruma ile kesintisiz oyun deneyimi.' },
        { icon: 'globe', title: 'Almanya Lokasyonu', description: 'Avrupa merkezli düşük gecikmeli altyapı.' },
      ]"
    />
    
    <FAQAccordion
      title="Sıkça Sorulan Sorular"
      :faqs="[
        { question: 'Ryzen sunucu kimler için uygundur?', answer: 'Oyun sunucuları, yüksek frekanslı işlem gerektiren uygulamalar, trading botları ve düşük gecikme gerektiren projeler için idealdir.' },
        { question: 'Normal VPS ile farkı nedir?', answer: 'Ryzen sunucular, daha yüksek tek çekirdek performansı, DDR5 RAM ve NVMe Gen4 SSD ile standart VPS sunuculara göre çok daha hızlıdır.' },
        { question: 'Hangi oyun sunucularını çalıştırabilirim?', answer: 'Minecraft, CS2, FiveM, Rust, ARK ve daha birçok oyun sunucusunu sorunsuz çalıştırabilirsiniz.' },
        { question: 'Gecikme süresi ne kadar?', answer: 'Almanya lokasyonumuzdan Türkiye\'ye ortalama 30-40ms ping süresi sunuyoruz.' },
      ]"
    />
  </div>
</template>
