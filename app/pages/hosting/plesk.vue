<script setup lang="ts">
import { pleskPlans } from '~/data/serverPlans'

useSeoMeta({
  title: 'Plesk Web Hosting | HostiGo',
  description: 'Plesk kontrol paneli ile modern hosting deneyimi. WordPress Toolkit, Git entegrasyonu ve daha fazlası.',
})
</script>

<template>
  <div>
    <PageHero
      badge="Plesk"
      badge-icon="window"
      title="Plesk Web Hosting"
      highlight="Modern Deneyim"
      description="Plesk kontrol paneli ile güçlü ve modern web hosting deneyimi yaşayın."
    />
    
    <PricingList :data="pleskPlans" />
    
    <FeatureGrid
      title="Plesk Hosting Özellikleri"
      subtitle="Özellikler"
      :features="[
        { icon: 'layout', title: 'Plesk Arayüzü', description: 'Modern ve sezgisel kontrol paneli.' },
        { icon: 'code', title: 'WordPress Toolkit', description: 'WordPress sitelerinizi kolayca yönetin.' },
        { icon: 'git-branch', title: 'Git Entegrasyonu', description: 'Doğrudan Git ile deployment yapın.' },
        { icon: 'lock', title: 'Ücretsiz SSL', description: 'Lets Encrypt SSL sertifikası dahil.' },
        { icon: 'shield', title: 'Güvenlik Taraması', description: 'Otomatik güvenlik taraması ve koruma.' },
        { icon: 'mail', title: 'E-posta Yönetimi', description: 'Profesyonel e-posta çözümleri.' },
      ]"
    />
    
    <FAQAccordion
      title="Sıkça Sorulan Sorular"
      :faqs="[
        { question: 'Plesk ile cPanel arasındaki fark nedir?', answer: 'Plesk daha modern bir arayüze sahiptir ve WordPress Toolkit, Git entegrasyonu gibi gelişmiş özellikler sunar. Her ikisi de güçlü hosting yönetim panelleridir.' },
        { question: 'WordPress Toolkit nedir?', answer: 'WordPress sitelerinizi tek bir yerden yönetmenizi, güncellemenizi ve güvenliğini sağlamanızı kolaylaştıran bir araçtır.' },
        { question: 'Node.js uygulaması çalıştırabilir miyim?', answer: 'Evet, Plesk Node.js, Python ve Ruby uygulamalarını destekler.' },
        { question: 'Staging ortamı var mı?', answer: 'Evet, WordPress Toolkit ile tek tıkla staging ortamı oluşturabilirsiniz.' },
      ]"
    />
  </div>
</template>
