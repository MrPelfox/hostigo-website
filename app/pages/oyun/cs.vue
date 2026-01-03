<script setup lang="ts">
import { csgoPlans } from '~/data/serverPlans'

useSeoMeta({
  title: 'CS2 Sunucu | HostiGo',
  description: 'Rekabetçi CS2 sunucuları için düşük ping, 128 tick ve DDoS koruması.',
})
</script>

<template>
  <div>
    <PageHero
      badge="Counter-Strike"
      badge-icon="crosshair"
      title="CS2 Sunucu"
      highlight="128 Tick"
      description="Rekabetçi oyun için optimize edilmiş, düşük ping ve yüksek stabilite."
    />
    
    <PricingList :data="csgoPlans" />
    
    <FeatureGrid
      title="CS2 Sunucu Özellikleri"
      subtitle="Özellikler"
      :features="[
        { icon: 'activity', title: '128 Tickrate', description: 'Profesyonel seviye oyun deneyimi.' },
        { icon: 'zap', title: 'Düşük Ping', description: 'Almanya ve Türkiye lokasyonları.' },
        { icon: 'shield', title: 'DDoS Koruması', description: 'Kesintisiz turnuva ve maç deneyimi.' },
        { icon: 'sliders', title: 'Özel Ayarlar', description: 'Server.cfg ve plugin desteği.' },
        { icon: 'download', title: 'Workshop Desteği', description: 'Steam Workshop haritaları.' },
        { icon: 'users', title: 'RCON Erişimi', description: 'Uzaktan sunucu yönetimi.' },
      ]"
    />
    
    <FAQAccordion
      title="Sıkça Sorulan Sorular"
      :faqs="[
        { question: 'CS:GO ve CS2 arasında fark var mı?', answer: 'Sunucularımız hem CS:GO hem de CS2 için optimize edilmiştir. Aynı altyapıyı kullanabilirsiniz.' },
        { question: '128 tick nedir?', answer: '128 tick, sunucunun saniyede 128 kez güncellenmesi demektir. Bu, daha hassas atışlar ve daha iyi oyun deneyimi sağlar.' },
        { question: 'SourceMod/MetaMod kurabilir miyim?', answer: 'Evet, tüm popüler pluginleri ve modları destekliyoruz.' },
        { question: 'Turnuva sunucusu kiralayabilir miyim?', answer: 'Evet, turnuvalar için özel konfigürasyonlu sunucular sağlıyoruz.' },
      ]"
    />
  </div>
</template>
