<script setup lang="ts">
import { dedicatedPlans } from '~/data/serverPlans'

useSeoMeta({
  title: 'Fiziksel Sunucu (Dedicated) | HostiGo',
  description: 'Tam donanım erişimi ile kurumsal düzeyde fiziksel sunucu çözümleri.',
})
</script>

<template>
  <div>
    <PageHero
      badge="Kurumsal Çözüm"
      badge-icon="server"
      title="Fiziksel Sunucu"
      highlight="Dedicated Server"
      description="Tam donanım erişimi, özel kaynaklar ve kurumsal düzeyde performans. Büyük projeler için ideal çözüm."
    />
    
    <PricingList :data="dedicatedPlans" />
    
    <FeatureGrid
      title="Fiziksel Sunucu Özellikleri"
      subtitle="Neden Dedicated Server?"
      :features="[
        { icon: 'server', title: 'Özel Donanım', description: 'Tüm sunucu kaynakları sadece size ait.' },
        { icon: 'cpu', title: 'Intel Xeon / AMD EPYC', description: 'Kurumsal sınıf işlemciler ile maksimum güç.' },
        { icon: 'hard-drive', title: 'RAID Depolama', description: 'Veri güvenliği için RAID yapılandırması.' },
        { icon: 'shield', title: 'IPMI Erişimi', description: 'Uzaktan donanım yönetimi ve konsol erişimi.' },
        { icon: 'zap', title: '10 Gbps Bağlantı', description: 'Yüksek bant genişliği seçenekleri.' },
        { icon: 'users', title: 'Özel Destek', description: 'Dedicated müşterilere öncelikli teknik destek.' },
      ]"
    />
    
    <FAQAccordion
      title="Sıkça Sorulan Sorular"
      :faqs="[
        { question: 'Fiziksel sunucu ile VPS arasındaki fark nedir?', answer: 'Fiziksel sunucuda tüm donanım kaynakları (CPU, RAM, disk) sadece size aittir ve paylaşılmaz. Bu, tutarlı performans ve tam kontrol sağlar.' },
        { question: 'IPMI erişimi nedir?', answer: 'IPMI (Intelligent Platform Management Interface), sunucunuzu uzaktan yönetmenizi, yeniden başlatmanızı ve konsol erişimi almanızı sağlayan bir arayüzdür.' },
        { question: 'Özel donanım konfigürasyonu yapılabilir mi?', answer: 'Evet, ihtiyaçlarınıza göre özel CPU, RAM, disk ve ağ konfigürasyonları yapabiliriz. Satış ekibimizle iletişime geçin.' },
        { question: 'Kurulum süresi ne kadar?', answer: 'Standart konfigürasyonlar 24-48 saat içinde, özel konfigürasyonlar 3-5 iş günü içinde kurulur.' },
      ]"
    />
  </div>
</template>
