<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()
</script>

<template>
  <button
    :disabled="disabled"
    :class="['btn', `btn--${variant}`, `btn--${size}`]"
    @click="emit('click', $event)"
  >
    <slot />
  </button>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: all 0.15s ease;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Variants */
.btn--primary {
  background: white;
  color: black;
}

.btn--primary:hover:not(:disabled) {
  opacity: 0.9;
}

.btn--secondary {
  background: hsl(0 0% 12%);
  color: hsl(0 0% 80%);
  border: 1px solid hsl(0 0% 18%);
}

.btn--secondary:hover:not(:disabled) {
  background: hsl(0 0% 15%);
  color: white;
}

.btn--ghost {
  background: transparent;
  color: hsl(0 0% 65%);
}

.btn--ghost:hover:not(:disabled) {
  color: white;
  background: hsl(0 0% 10%);
}

/* Sizes */
.btn--sm {
  height: 32px;
  padding: 0 12px;
  font-size: 0.8125rem;
  border-radius: 6px;
}

.btn--md {
  height: 40px;
  padding: 0 16px;
  font-size: 0.875rem;
  border-radius: 8px;
}

.btn--lg {
  height: 48px;
  padding: 0 24px;
  font-size: 0.9375rem;
  border-radius: 8px;
}
</style>
