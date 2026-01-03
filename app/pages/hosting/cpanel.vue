<script setup lang="ts">
import { cpanelPlans } from '~/data/serverPlans'

useSeoMeta({
  title: 'cPanel Web Hosting | HostiGo',
  description: 'cPanel arayüzüyle kolay site ve mail yönetimi. NVMe SSD, ücretsiz SSL ve 7/24 destek.',
})
</script>

<template>
  <div>
    <PageHero
      badge="cPanel"
      badge-icon="layout"
      title="cPanel Web Hosting"
      highlight="Kolay Yönetim"
      description="cPanel kontrol paneli ile web sitenizi ve e-postalarınızı kolayca yönetin."
    />
    
    <PricingList :data="cpanelPlans" />
    
    <FeatureGrid
      title="cPanel Hosting Özellikleri"
      subtitle="Özellikler"
      :features="[
        { icon: 'layout', title: 'cPanel Arayüzü', description: 'Kullanıcı dostu kontrol paneli ile kolay yönetim.' },
        { icon: 'mail', title: 'E-posta Yönetimi', description: 'Profesyonel e-posta hesapları ve webmail erişimi.' },
        { icon: 'database', title: 'MySQL Veritabanı', description: 'phpMyAdmin ile kolay veritabanı yönetimi.' },
        { icon: 'lock', title: 'Ücretsiz SSL', description: 'Lets Encrypt SSL sertifikası dahil.' },
        { icon: 'zap', title: 'NVMe SSD', description: 'Ultra hızlı depolama ile yüksek performans.' },
        { icon: 'shield', title: 'Günlük Yedekleme', description: 'Otomatik yedekleme ve kolay geri yükleme.' },
      ]"
    />
    
    <FAQAccordion
      title="Sıkça Sorulan Sorular"
      :faqs="[
        { question: 'cPanel nedir?', answer: 'cPanel, web hosting hesabınızı yönetmenizi sağlayan popüler bir kontrol panelidir. Dosya yönetimi, e-posta, veritabanı ve daha fazlasını kolayca yapabilirsiniz.' },
        { question: 'WordPress kurabilir miyim?', answer: 'Evet, Softaculous ile tek tıkla WordPress ve 400+ uygulama kurabilirsiniz.' },
        { question: 'E-posta hesabı nasıl oluşturulur?', answer: 'cPanel üzerinden Email Accounts bölümünden dakikalar içinde profesyonel e-posta hesabı oluşturabilirsiniz.' },
        { question: 'SSL sertifikası dahil mi?', answer: 'Evet, tüm planlarımızda ücretsiz Lets Encrypt SSL sertifikası dahildir.' },
      ]"
    />
  </div>
</template>
