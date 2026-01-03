<script setup lang="ts">
useSeoMeta({
  title: 'Hizmet Sözleşmesi | HostiGo',
  description: 'HostiGo hizmet kullanım koşulları ve kapsamı.',
})
</script>

<template>
  <div>
    <PageHero
      badge="Yasal"
      badge-icon="file-text"
      title="Hizmet Sözleşmesi"
      highlight="Kullanım Koşulları"
      description="Hizmetlerimizi kullanmadan önce lütfen bu sözleşmeyi okuyun."
    />
    
    <section class="section">
      <div class="container-sm">
        <div class="legal-content">
          <p class="legal-date">Son güncelleme: 1 Ocak 2026</p>
          
          <h2>1. Genel Hükümler</h2>
          <p>
            Bu sözleşme, HostiGo ("Şirket") tarafından sunulan hosting ve ilgili hizmetlerin kullanım koşullarını belirler. 
            Hizmetlerimizi kullanarak bu sözleşmeyi kabul etmiş sayılırsınız.
          </p>
          
          <h2>2. Hizmet Kapsamı</h2>
          <p>
            HostiGo, web hosting, VPS, dedicated sunucu, domain ve ilgili hizmetler sunmaktadır. 
            Hizmet detayları ve özellikleri seçilen pakete göre değişiklik gösterebilir.
          </p>
          
          <h2>3. Kullanıcı Sorumlulukları</h2>
          <p>Kullanıcılar aşağıdaki kurallara uymakla yükümlüdür:</p>
          <ul>
            <li>Yasalara aykırı içerik barındırmamak</li>
            <li>Spam ve kötü amaçlı yazılım dağıtmamak</li>
            <li>Diğer kullanıcıların hizmetlerini engellemamek</li>
            <li>Hesap bilgilerini güvenli tutmak</li>
          </ul>
          
          <h2>4. Ödeme Koşulları</h2>
          <p>
            Hizmet bedelleri peşin olarak tahsil edilir. Yenileme ödemeleri, hizmet bitiş tarihinden önce yapılmalıdır. 
            Ödeme yapılmaması durumunda hizmet askıya alınabilir.
          </p>
          
          <h2>5. İptal ve İade</h2>
          <p>
            İlk 14 gün içinde iptal talebinde bulunan müşterilere tam iade yapılır. 
            14 günden sonra yapılan iptallerde iade yapılmaz.
          </p>
          
          <h2>6. Uptime Garantisi</h2>
          <p>
            %99.9 uptime garantisi sunuyoruz. Bu garantinin altında kalan durumlarda, 
            kesinti süresine orantılı olarak hesabınıza kredi yansıtılır.
          </p>
          
          <h2>7. Veri Güvenliği</h2>
          <p>
            Verileriniz güvenli veri merkezlerinde saklanır. Günlük yedeklemeler alınır. 
            Ancak kullanıcılar kendi yedeklerini de almakla sorumludur.
          </p>
          
          <h2>8. Sözleşme Değişiklikleri</h2>
          <p>
            HostiGo, bu sözleşmeyi önceden haber vermeksizin değiştirme hakkını saklı tutar. 
            Değişiklikler web sitesinde yayınlandığı tarihte yürürlüğe girer.
          </p>
          
          <h2>9. İletişim</h2>
          <p>
            Sorularınız için destek@hostigo.com adresinden bize ulaşabilirsiniz.
          </p>
        </div>
      </div>
    </section>
  </div>
</template>
