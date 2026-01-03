<script setup lang="ts">
useSeoMeta({
  title: 'Hakkımızda | HostiGo',
  description: 'HostiGo - Yüksek performanslı cloud hosting çözümleri. Vizyonumuz, misyonumuz ve hikayemiz.',
})
</script>

<template>
  <div>
    <PageHero
      badge="Kurumsal"
      badge-icon="building"
      title="Hakkımızda"
      highlight="Hikayemiz"
      description="2020'den beri binlerce müşteriye güvenilir hosting hizmeti sunuyoruz."
    />
    
    <section class="section">
      <div class="container-sm">
        <div class="content-block">
          <h2 class="content-title" style="margin-top: 0;">Misyonumuz</h2>
          <p class="content-text">
            Her ölçekteki işletmeye ve bireye, yüksek performanslı, güvenilir ve uygun fiyatlı hosting çözümleri sunmak. 
            Teknolojinin gücünü herkes için erişilebilir kılmak.
          </p>
          
          <h2 class="content-title">Vizyonumuz</h2>
          <p class="content-text">
            Türkiye ve Avrupa'nın lider cloud hosting sağlayıcısı olmak. 
            Müşteri memnuniyetini her zaman ön planda tutarak, sürekli gelişen teknolojilerle hizmet kalitemizi artırmak.
          </p>
          
          <h2 class="content-title">Değerlerimiz</h2>
          <ul class="content-list">
            <li>Müşteri odaklı yaklaşım</li>
            <li>Şeffaflık ve güvenilirlik</li>
            <li>Sürekli yenilik ve gelişim</li>
            <li>7/24 teknik destek</li>
            <li>Kaliteden ödün vermeme</li>
          </ul>
        </div>
      </div>
    </section>
    
    <FeatureGrid
      title="Neden HostiGo?"
      subtitle="Avantajlarımız"
      :features="[
        { icon: 'users', title: '10.000+ Müşteri', description: 'Binlerce mutlu müşteriye hizmet veriyoruz.' },
        { icon: 'server', title: '50.000+ Sunucu', description: 'Aktif sunucu sayımız her geçen gün artıyor.' },
        { icon: 'globe', title: '3 Lokasyon', description: 'Türkiye, Almanya ve Hollanda veri merkezleri.' },
        { icon: 'clock', title: '%99.9 Uptime', description: 'Yüksek erişilebilirlik garantisi.' },
        { icon: 'headphones', title: '7/24 Destek', description: 'Her zaman yanınızdayız.' },
        { icon: 'award', title: '5 Yıllık Tecrübe', description: '2020den beri sektördeyiz.' },
      ]"
    />
  </div>
</template>
