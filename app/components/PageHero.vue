<script setup lang="ts">
interface Props {
  badge?: string
  title: string
  highlight?: string
  description: string
}

defineProps<Props>()
</script>

<template>
  <section class="page-hero">
    <div class="hero-content">
      <div v-if="badge" class="badge">
        <span>{{ badge }}</span>
      </div>
      
      <h1 class="title">
        {{ title }}
        <span v-if="highlight" class="highlight">{{ highlight }}</span>
      </h1>
      
      <p class="description">{{ description }}</p>
      
      <div class="cta-group">
        <slot name="actions">
          <button class="btn-primary">
            <span>Hemen Başla</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
          <button class="btn-secondary">Fiyatları Gör</button>
        </slot>
      </div>
    </div>
    
    <div class="hero-bg"></div>
  </section>
</template>

<style scoped>
.page-hero {
  min-height: 50vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 140px 24px 80px;
  position: relative;
  text-align: center;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 80% 50% at 50% -20%, hsl(0 0% 15% / 0.5) 0%, transparent 50%);
  pointer-events: none;
}

.hero-content {
  max-width: 720px;
  position: relative;
  z-index: 1;
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  background: hsl(0 0% 10%);
  border: 1px solid hsl(0 0% 18%);
  border-radius: 100px;
  font-size: 0.8125rem;
  color: hsl(0 0% 70%);
  margin-bottom: 24px;
}

.title {
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin-bottom: 20px;
  background: linear-gradient(180deg, hsl(0 0% 100%) 0%, hsl(0 0% 60%) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.highlight {
  display: block;
  background: linear-gradient(180deg, hsl(0 0% 70%) 0%, hsl(0 0% 45%) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.description {
  font-size: 1.125rem;
  line-height: 1.7;
  color: hsl(0 0% 50%);
  margin-bottom: 32px;
  max-width: 540px;
  margin-inline: auto;
}

.cta-group {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  font-size: 0.9375rem;
  font-weight: 500;
  color: white;
  background: linear-gradient(180deg, hsl(0 0% 20%) 0%, hsl(0 0% 10%) 100%);
  border: none;
  border-radius: 10px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: transform 0.2s ease;
}

.btn-primary::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 10px;
  padding: 1px;
  background: linear-gradient(180deg, hsl(0 0% 40%) 0%, hsl(0 0% 15%) 100%);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}

.btn-primary:hover {
  transform: translateY(-2px);
}

.btn-secondary {
  padding: 12px 24px;
  font-size: 0.9375rem;
  font-weight: 500;
  color: hsl(0 0% 60%);
  background: transparent;
  border: 1px solid hsl(0 0% 20%);
  border-radius: 10px;
  cursor: pointer;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.btn-secondary:hover {
  color: white;
  border-color: hsl(0 0% 35%);
}

@media (max-width: 768px) {
  .page-hero {
    padding: 120px 16px 60px;
  }
  
  .description {
    font-size: 1rem;
  }
}
</style>
