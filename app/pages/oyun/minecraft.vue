<script setup lang="ts">
import { minecraftPlans } from '~/data/serverPlans'

useSeoMeta({
  title: 'Minecraft Sunucu | HostiGo',
  description: 'SMP, Skyblock, PvP ve network yapıları için optimize edilmiş Minecraft sunucuları.',
})
</script>

<template>
  <div>
    <PageHero
      badge="Minecraft"
      badge-icon="pickaxe"
      title="Minecraft Sunucu"
      highlight="Oyun Deneyimi"
      description="Yüksek performanslı donanım ve düşük ping ile kesintisiz Minecraft deneyimi."
    />
    
    <PricingList :data="minecraftPlans" />
    
    <FeatureGrid
      title="Minecraft Sunucu Özellikleri"
      subtitle="Özellikler"
      :features="[
        { icon: 'cpu', title: 'Yüksek Frekans CPU', description: '5.0GHz+ işlemciler ile düşük TPS sorunu.' },
        { icon: 'zap', title: 'NVMe SSD', description: 'Hızlı chunk yükleme ve world save.' },
        { icon: 'shield', title: 'DDoS Koruması', description: 'Gelişmiş DDoS koruma ile kesintisiz oyun.' },
        { icon: 'terminal', title: 'Tam Kontrol', description: 'FTP, SFTP ve konsol erişimi.' },
        { icon: 'package', title: 'Mod Desteği', description: 'Forge, Fabric, Paper, Spigot desteği.' },
        { icon: 'users', title: 'Kolay Yönetim', description: 'Pterodactyl panel ile kolay sunucu yönetimi.' },
      ]"
    />
    
    <FAQAccordion
      title="Sıkça Sorulan Sorular"
      :faqs="[
        { question: 'Hangi Minecraft sürümlerini destekliyorsunuz?', answer: 'Java Edition ve Bedrock Edition dahil tüm sürümleri destekliyoruz.' },
        { question: 'Mod ve plugin yükleyebilir miyim?', answer: 'Evet, Forge, Fabric, Paper, Spigot ve daha fazlasını destekliyoruz.' },
        { question: 'Sunucu ne kadar sürede kurulur?', answer: 'Ödeme onayından sonra sunucunuz anında kurulur ve kullanıma hazır hale gelir.' },
        { question: 'BungeeCord/Velocity network kurabilir miyim?', answer: 'Evet, Network paketimiz ile proxy sunucu kurabilirsiniz.' },
      ]"
    />
  </div>
</template>
