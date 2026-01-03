<script setup lang="ts">
import { resellerPlans } from '~/data/serverPlans'

useSeoMeta({
  title: 'Reseller Hosting | HostiGo',
  description: 'Bayiler için ölçeklenebilir hosting altyapısı. White-label çözümler ve WHM erişimi.',
})
</script>

<template>
  <div>
    <PageHero
      badge="Bayi"
      badge-icon="users"
      title="Reseller Hosting"
      highlight="Kendi İşinizi Kurun"
      description="White-label hosting çözümleri ile kendi hosting işinizi başlatın."
    />
    
    <PricingList :data="resellerPlans" />
    
    <FeatureGrid
      title="Reseller Hosting Özellikleri"
      subtitle="Özellikler"
      :features="[
        { icon: 'users', title: 'WHM Erişimi', description: 'Müşteri hesaplarını kolayca yönetin.' },
        { icon: 'eye-off', title: 'White-Label', description: 'Kendi markanızla hizmet verin.' },
        { icon: 'package', title: 'Paket Oluşturma', description: 'Özel hosting paketleri tanımlayın.' },
        { icon: 'credit-card', title: 'WHMCS Uyumlu', description: 'Otomatik faturalama entegrasyonu.' },
        { icon: 'headphones', title: 'Teknik Destek', description: 'Müşterileriniz için 7/24 destek.' },
        { icon: 'trending-up', title: 'Ölçeklenebilir', description: 'İşiniz büyüdükçe kaynakları artırın.' },
      ]"
    />
    
    <FAQAccordion
      title="Sıkça Sorulan Sorular"
      :faqs="[
        { question: 'Reseller hosting nedir?', answer: 'Reseller hosting, bizden aldığınız kaynakları kendi müşterilerinize satmanızı sağlar. Kendi hosting şirketinizi kurabilirsiniz.' },
        { question: 'White-label ne demek?', answer: 'Müşterileriniz HostiGo markasını görmez, kendi markanızla hizmet verirsiniz.' },
        { question: 'WHMCS entegrasyonu var mı?', answer: 'Evet, WHMCS ile otomatik hesap oluşturma ve faturalama yapabilirsiniz.' },
        { question: 'Kaç müşteri hesabı açabilirim?', answer: 'Seçtiğiniz pakete göre değişir. Enterprise pakette sınırsız hesap açabilirsiniz.' },
      ]"
    />
  </div>
</template>
