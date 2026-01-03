<script setup lang="ts">
import { vpsPlans } from '~/data/serverPlans'

useSeoMeta({
  title: 'Sanal Sunucu (VPS) | HostiGo',
  description: 'Esnek kaynaklar ve tam yönetim özgürlüğü ile yüksek performanslı VPS sunucu çözümleri.',
})
</script>

<template>
  <div>
    <PageHero
      badge="Yüksek Performans"
      badge-icon="zap"
      title="Sanal Sunucu"
      highlight="VPS Hosting"
      description="Esnek kaynaklar, tam root erişimi ve yüksek performans. Projeleriniz için ideal VPS çözümleri."
    />
    
    <PricingList :data="vpsPlans" />
    
    <FeatureGrid
      title="VPS Sunucu Özellikleri"
      subtitle="Neden Sanal Sunucu?"
      :features="[
        { icon: 'cpu', title: 'Tam Root Erişimi', description: 'Sunucunuz üzerinde tam kontrol ve yönetim özgürlüğü.' },
        { icon: 'zap', title: 'NVMe SSD Depolama', description: 'Ultra hızlı okuma/yazma hızları ile maksimum performans.' },
        { icon: 'shield', title: 'DDoS Koruması', description: 'Gelişmiş DDoS koruma sistemi ile kesintisiz hizmet.' },
        { icon: 'clock', title: 'Anında Kurulum', description: 'Siparişiniz dakikalar içinde aktif edilir.' },
        { icon: 'refresh', title: 'Esnek Ölçekleme', description: 'İhtiyacınıza göre kaynakları anında artırın.' },
        { icon: 'headphones', title: '7/24 Destek', description: 'Teknik ekibimiz her zaman yanınızda.' },
      ]"
    />
    
    <FAQAccordion
      title="Sıkça Sorulan Sorular"
      :faqs="[
        { question: 'VPS sunucu nedir?', answer: 'VPS (Virtual Private Server), fiziksel bir sunucunun sanallaştırma teknolojisi ile bölünmesiyle oluşturulan özel sanal sunuculardır. Her VPS kendi işletim sistemi, kaynakları ve tam root erişimine sahiptir.' },
        { question: 'Hangi işletim sistemlerini destekliyorsunuz?', answer: 'Ubuntu, Debian, CentOS, AlmaLinux, Rocky Linux ve Windows Server dahil birçok işletim sistemini destekliyoruz.' },
        { question: 'Sunucu kurulumu ne kadar sürer?', answer: 'Ödeme onayından sonra sunucunuz otomatik olarak dakikalar içinde kurulur ve kullanıma hazır hale gelir.' },
        { question: 'Kaynaklarımı yükseltebilir miyim?', answer: 'Evet, ihtiyacınıza göre CPU, RAM ve disk alanını istediğiniz zaman yükseltebilirsiniz.' },
      ]"
    />
  </div>
</template>
