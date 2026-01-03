# HostiGo - Premium Hosting Landing Page

Yüksek performanslı, SEO dostu ve erişilebilir hosting landing page. Nuxt 3, TypeScript, Tailwind CSS, GSAP ve Anime.js ile geliştirildi.

## 🚀 Özellikler

- **Modern Stack**: Nuxt 3 + TypeScript + Tailwind CSS
- **Animasyonlar**: GSAP (timeline, scroll-trigger) + Anime.js (micro-interactions)
- **Shadcn-style UI**: Tailwind token mapping ile özelleştirilebilir bileşenler
- **Dark Theme**: Glassmorphism, soft shadows, glow efektleri
- **SEO Optimized**: Meta tags, structured data, sitemap
- **Accessible**: ARIA attributes, keyboard navigation, reduced motion support
- **Responsive**: Mobile-first tasarım

## 📦 Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## 🎨 Design Tokens

Token sistemi `app/assets/css/tokens.css` dosyasında tanımlı. Tailwind config ile entegre:

```css
/* Renkler */
--vp-primary: 217 91% 60%;
--vp-bg-base: 222 47% 8%;
--vp-text-primary: 210 40% 98%;

/* Shadows */
--vp-shadow-glow: 0 0 40px -10px hsl(var(--vp-primary) / 0.5);

/* Radius */
--vp-radius-lg: 0.75rem;
```

## 🧩 Bileşenler

### UI Components
- `Button.vue` - Primary, secondary, ghost, outline variants
- `Badge.vue` - Status badges
- `Card.vue` - Glass card with variants
- `ToggleSwitch.vue` - Accessible toggle

### Page Components
- `Header.vue` - Floating glass navbar with scroll effects
- `Hero.vue` - GSAP staggered entrance animation
- `PricingGrid.vue` / `PricingCard.vue` - Scroll-triggered stagger
- `FeatureGrid.vue` / `FeatureCard.vue` - Anime.js hover effects
- `PerformanceGauge.vue` - SVG gauge with needle animation
- `FAQAccordion.vue` - Accessible accordion with height animation
- `Footer.vue` - Glass footer

## 🎬 Animasyonlar

### GSAP (Timeline & Scroll)
- Hero entrance: staggered text reveal
- Pricing cards: scroll-triggered stagger
- Featured card: hover scale + glow timeline

### Anime.js (Micro-interactions)
- Button hover pulse
- Gauge needle rotation
- Counter animation
- Feature card lift effect
- FAQ accordion height transition

### Reduced Motion
Tüm animasyonlar `prefers-reduced-motion` media query'yi destekler.

## 📁 Proje Yapısı

```
nuxt-premium-app/
├── app/
│   ├── assets/css/
│   │   ├── tokens.css      # Design tokens
│   │   └── main.css        # Global styles
│   ├── components/
│   │   ├── ui/             # Shadcn-style components
│   │   └── *.vue           # Page components
│   ├── composables/
│   │   ├── useAnimate.ts   # GSAP + Anime helpers
│   │   └── useTheme.ts     # Theme management
│   ├── layouts/
│   │   └── default.vue
│   ├── pages/
│   │   └── index.vue
│   └── plugins/
│       ├── gsap.client.ts
│       └── anime.client.ts
├── tailwind.config.ts
└── nuxt.config.ts
```

## 🔧 Composables

### useAnimate
```ts
const { 
  createHeroTimeline,
  createPricingTimeline,
  createScrollFadeIn,
  pulseButton,
  rotateNeedle,
  animateCounter,
} = useAnimate()
```

### useTheme
```ts
const { theme, isDark, toggleTheme } = useTheme()
```

## 📝 Lisans

MIT
