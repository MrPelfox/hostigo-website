<script setup lang="ts">
interface Props {
  hoverable?: boolean
}

withDefaults(defineProps<Props>(), {
  hoverable: false,
})
</script>

<template>
  <div :class="['card', { 'card--hoverable': hoverable }]">
    <slot />
  </div>
</template>

<style scoped>
.card {
  padding: 24px;
  background: hsl(0 0% 7%);
  border: 1px solid hsl(0 0% 12%);
  border-radius: 12px;
}

.card--hoverable {
  transition: border-color 0.2s ease, background 0.2s ease;
}

.card--hoverable:hover {
  background: hsl(0 0% 9%);
  border-color: hsl(0 0% 18%);
}
</style>
