<script setup lang="ts">
import { gsap } from 'gsap'

const headerRef = ref<HTMLElement>()
const navRef = ref<HTMLElement>()
const panelRef = ref<HTMLElement>()
const innerRef = ref<HTMLElement>()

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)
const isPanelOpen = ref(false)
const activeDropdownIndex = ref<number | null>(null)

let closeTimeout: ReturnType<typeof setTimeout> | null = null

interface DropdownItem {
  icon: string
  title: string
  desc: string
  href: string
}

interface NavItem {
  label: string
  href?: string
  dropdownIndex?: number
  items?: DropdownItem[]
}

const navItems: NavItem[] = [
  { label: 'Ana Sayfa', href: '/' },
  {
    label: 'Sunucular',
    dropdownIndex: 0,
    items: [
      { icon: 'server', title: 'Sanal Sunucu', desc: 'Esnek kaynaklar, tam yönetim özgürlüğü.', href: '/sunucular/sanal-sunucu' },
      { icon: 'cpu', title: 'Ryzen Sunucu', desc: 'Yüksek frekanslı Ryzen işlemcilerle maksimum performans.', href: '/sunucular/ryzen-sunucu' },
      { icon: 'globe', title: 'Almanya Sunucu', desc: 'Avrupa lokasyonlu düşük gecikmeli altyapı.', href: '/sunucular/almanya-sunucu' },
      { icon: 'database', title: 'Fiziksel Sunucu', desc: 'Tam donanım erişimiyle kurumsal çözümler.', href: '/sunucular/fiziksel-sunucu' },
    ],
  },
  {
    label: 'Web Hosting',
    dropdownIndex: 1,
    items: [
      { icon: 'layout', title: 'Cpanel Web Hosting', desc: 'CPanel arayüzüyle kolay site ve mail yönetimi.', href: '/hosting/cpanel' },
      { icon: 'users', title: 'Plesk Reseller Hosting', desc: 'Bayiler için ölçeklenebilir hosting altyapısı.', href: '/hosting/reseller' },
      { icon: 'window', title: 'Plesk Web Hosting', desc: 'Plesk kontrol paneli ile modern hosting deneyimi.', href: '/hosting/plesk' },
    ],
  },
  { label: 'Alan Adı', href: '/alan-adi' },
  {
    label: 'Oyun Sunucuları',
    dropdownIndex: 2,
    items: [
      { icon: 'crosshair', title: 'CS', desc: 'Rekabetçi CS sunucuları için düşük ping ve stabilite.', href: '/oyun/cs' },
      { icon: 'box', title: 'Minecraft', desc: 'SMP, Skyblock, PvP ve network yapıları için optimize.', href: '/oyun/minecraft' },
      { icon: 'gamepad', title: 've diğer oyunlar', desc: 'Çeşitli oyunlar için özel yapılandırılabilir sunucular.', href: '/oyun/diger' },
    ],
  },
  {
    label: 'Kurumsal',
    dropdownIndex: 3,
    items: [
      { icon: 'building', title: 'Hakkımızda', desc: "HostiGo'nun vizyonu, misyonu ve hikayesi.", href: '/hakkimizda' },
      { icon: 'headphones', title: 'İletişim', desc: '7/24 ulaşabileceğiniz destek kanallarımız.', href: '/iletisim' },
      { icon: 'file-text', title: 'Hizmet Sözleşmesi', desc: 'Hizmet kullanım koşulları ve kapsamı.', href: '/sozlesme' },
    ],
  },
]

const iconPaths: Record<string, string> = {
  server: 'M2 2h20v8H2zM2 14h20v8H2zM6 6h.01M6 18h.01',
  cpu: 'M9 9h6v6H9zM9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3',
  globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z',
  database: 'M12 2C6.48 2 2 4.02 2 6.5v11C2 19.98 6.48 22 12 22s10-2.02 10-4.5v-11C22 4.02 17.52 2 12 2zM2 12c0 2.48 4.48 4.5 10 4.5s10-2.02 10-4.5',
  layout: 'M3 3h18v18H3zM3 9h18M9 21V9',
  users: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  window: 'M3 3h18v18H3zM3 9h18',
  crosshair: 'M12 2v4M12 18v4M2 12h4M18 12h4M12 12m-8 0a8 8 0 1 0 16 0 8 8 0 1 0-16 0',
  box: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z',
  gamepad: 'M6 12h4M8 10v4M15 13h.01M18 11h.01M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z',
  building: 'M3 21h18M9 8h1M9 12h1M9 16h1M14 8h1M14 12h1M14 16h1M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16',
  headphones: 'M3 18v-6a9 9 0 0 1 18 0v6M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z',
  'file-text': 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8',
}

function openDropdown(item: NavItem, triggerEl: HTMLElement) {
  if (!item.items || !panelRef.value || !innerRef.value || !navRef.value) return

  if (closeTimeout) {
    clearTimeout(closeTimeout)
    closeTimeout = null
  }

  gsap.killTweensOf(panelRef.value)
  gsap.killTweensOf(innerRef.value)

  const navRect = navRef.value.getBoundingClientRect()
  const triggerRect = triggerEl.getBoundingClientRect()
  const targetCenter = triggerRect.left - navRect.left + triggerRect.width / 2

  const wasOpen = isPanelOpen.value

  activeDropdownIndex.value = item.dropdownIndex ?? null
  isPanelOpen.value = true
  panelRef.value.style.visibility = 'visible'
  panelRef.value.style.pointerEvents = 'auto'

  if (wasOpen) {
    // Switching - slide position
    gsap.to(panelRef.value, { 
      left: targetCenter,
      duration: 0.2, 
      ease: 'power3.out'
    })
  } else {
    // Opening fresh - scale + fade from center
    panelRef.value.style.left = targetCenter + 'px'
    gsap.fromTo(panelRef.value, 
      { opacity: 0, scale: 0.95, y: -4 },
      { opacity: 1, scale: 1, y: 0, duration: 0.2, ease: 'back.out(1.5)' }
    )
    gsap.fromTo(innerRef.value,
      { opacity: 0, y: -8 },
      { opacity: 1, y: 0, duration: 0.25, delay: 0.05, ease: 'power2.out' }
    )
  }
}

function closeDropdown() {
  if (!isPanelOpen.value || !panelRef.value) return

  gsap.killTweensOf(panelRef.value)
  if (innerRef.value) gsap.killTweensOf(innerRef.value)
  
  isPanelOpen.value = false
  activeDropdownIndex.value = null

  // Simple close animation
  gsap.to(panelRef.value, {
    opacity: 0,
    y: -8,
    duration: 0.12,
    ease: 'power2.in',
    onComplete: () => {
      if (panelRef.value && !isPanelOpen.value) {
        panelRef.value.style.visibility = 'hidden'
        panelRef.value.style.pointerEvents = 'none'
        gsap.set(panelRef.value, { y: 0 })
        if (innerRef.value) gsap.set(innerRef.value, { opacity: 1, y: 0 })
      }
    },
  })
}

function handleNavMouseEnter(item: NavItem, event: MouseEvent) {
  if (closeTimeout) {
    clearTimeout(closeTimeout)
    closeTimeout = null
  }
  if (window.innerWidth > 900 && item.items) {
    openDropdown(item, event.currentTarget as HTMLElement)
  }
}

function handleNavClick(item: NavItem, event: MouseEvent) {
  event.preventDefault()
  if (!item.items) return

  if (isPanelOpen.value && activeDropdownIndex.value === item.dropdownIndex) {
    closeDropdown()
  } else {
    openDropdown(item, event.currentTarget as HTMLElement)
  }
}

function handleNavMouseLeave() {
  if (window.innerWidth > 900) {
    closeTimeout = setTimeout(closeDropdown, 120)
  }
}

function handlePanelEnter() {
  if (closeTimeout) {
    clearTimeout(closeTimeout)
    closeTimeout = null
  }
}

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  if (!isMobileMenuOpen.value) closeDropdown()
}

onMounted(() => {
  const handleScroll = () => {
    isScrolled.value = window.scrollY > 20
  }

  const handleResize = () => {
    if (window.innerWidth > 900) {
      isMobileMenuOpen.value = false
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', handleResize)

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
    window.removeEventListener('resize', handleResize)
    if (closeTimeout) clearTimeout(closeTimeout)
  })
})
</script>

<template>
  <header
    ref="headerRef"
    :class="['header', { 'header--scrolled': isScrolled }]"
  >
    <div class="header-container">
      <NuxtLink to="/" class="logo">
        <img src="/logo.png" alt="HostiGo" class="logo-img" />
      </NuxtLink>

      <nav
        ref="navRef"
        :class="['main-nav', { open: isMobileMenuOpen }]"
        @mouseleave="handleNavMouseLeave"
      >
        <ul class="nav-list">
          <li
            v-for="item in navItems"
            :key="item.label"
            :class="['nav-item', { 'has-dropdown': item.items, active: activeDropdownIndex === item.dropdownIndex }]"
            @mouseenter="(e) => handleNavMouseEnter(item, e)"
          >
            <NuxtLink v-if="!item.items && item.href" :to="item.href" class="nav-link">
              {{ item.label }}
            </NuxtLink>
            <button v-else class="nav-link" @click="(e) => handleNavClick(item, e)">
              {{ item.label }}
              <svg v-if="item.items" class="nav-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>

            <!-- Mobile dropdown -->
            <div v-if="item.items && isMobileMenuOpen" class="mobile-dropdown">
              <NuxtLink
                v-for="subItem in item.items"
                :key="subItem.title"
                :to="subItem.href"
                class="dropdown-link"
              >
                <span class="dropdown-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path :d="iconPaths[subItem.icon]" />
                  </svg>
                </span>
                <span class="dropdown-text">
                  <span class="dropdown-title">{{ subItem.title }}</span>
                  <span class="dropdown-desc">{{ subItem.desc }}</span>
                </span>
              </NuxtLink>
            </div>
          </li>
        </ul>

        <!-- Desktop dropdown panel -->
        <div 
          ref="panelRef" 
          class="dropdown-panel"
          @mouseenter="handlePanelEnter"
          @mouseleave="handleNavMouseLeave"
        >
          <div ref="innerRef" class="dropdown-inner">
            <template v-if="activeDropdownIndex !== null">
              <NuxtLink
                v-for="subItem in navItems.find(n => n.dropdownIndex === activeDropdownIndex)?.items"
                :key="subItem?.title"
                :to="subItem?.href || '#'"
                class="dropdown-link"
              >
                <span class="dropdown-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path :d="iconPaths[subItem?.icon || '']" />
                  </svg>
                </span>
                <span class="dropdown-text">
                  <span class="dropdown-title">{{ subItem?.title }}</span>
                  <span class="dropdown-desc">{{ subItem?.desc }}</span>
                </span>
              </NuxtLink>
            </template>
          </div>
        </div>
      </nav>

      <div class="header-actions">
        <button class="cta-button">Müşteri Paneli</button>
        <button class="menu-toggle" aria-label="Menüyü aç/kapat" @click="toggleMobileMenu">
          <span :class="['menu-line', { open: isMobileMenuOpen }]" />
          <span :class="['menu-line', { open: isMobileMenuOpen }]" />
          <span :class="['menu-line', { open: isMobileMenuOpen }]" />
        </button>
      </div>
    </div>
  </header>
</template>
