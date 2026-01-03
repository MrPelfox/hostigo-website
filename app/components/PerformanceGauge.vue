<script setup lang="ts">
interface Props {
  value: number
  max: number
  label: string
  unit: string
}

const props = withDefaults(defineProps<Props>(), {
  value: 50,
  max: 100,
  label: 'Performans',
  unit: '%',
})

const percentage = computed(() => Math.round((props.value / props.max) * 100))
</script>

<template>
  <div class="gauge-card">
    <div class="gauge-visual">
      <svg viewBox="0 0 100 50" class="gauge-svg">
        <path
          d="M 10 50 A 40 40 0 0 1 90 50"
          fill="none"
          stroke="hsl(0 0% 15%)"
          stroke-width="8"
          stroke-linecap="round"
        />
        <path
          d="M 10 50 A 40 40 0 0 1 90 50"
          fill="none"
          stroke="hsl(0 0% 50%)"
          stroke-width="8"
          stroke-linecap="round"
          :stroke-dasharray="`${(percentage / 100) * 126} 126`"
        />
      </svg>
    </div>
    <div class="gauge-value">
      {{ value }}<span class="gauge-unit">{{ unit }}</span>
    </div>
    <div class="gauge-label">{{ label }}</div>
  </div>
</template>

<style scoped>
.gauge-card {
  padding: 24px;
  background: hsl(0 0% 7%);
  border: 1px solid hsl(0 0% 12%);
  border-radius: 12px;
  text-align: center;
}

.gauge-visual {
  width: 120px;
  height: 60px;
  margin: 0 auto 16px;
}

.gauge-svg {
  width: 100%;
  height: 100%;
}

.gauge-value {
  font-size: 2rem;
  font-weight: 700;
  color: white;
  margin-bottom: 4px;
}

.gauge-unit {
  font-size: 1rem;
  color: hsl(0 0% 50%);
  margin-left: 4px;
}

.gauge-label {
  font-size: 0.875rem;
  color: hsl(0 0% 45%);
}
</style>
