<script setup lang="ts">
interface Props {
  variant?: 'default' | 'primary' | 'success'
}

withDefaults(defineProps<Props>(), {
  variant: 'default',
})
</script>

<template>
  <span :class="['badge', `badge--${variant}`]">
    <slot />
  </span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: 100px;
}

.badge--default {
  background: hsl(0 0% 10%);
  color: hsl(0 0% 60%);
  border: 1px solid hsl(0 0% 15%);
}

.badge--primary {
  background: hsl(0 0% 15%);
  color: white;
  border: 1px solid hsl(0 0% 20%);
}

.badge--success {
  background: hsl(142 71% 45% / 0.15);
  color: hsl(142 71% 55%);
  border: 1px solid hsl(142 71% 45% / 0.3);
}
</style>
