<script setup lang="ts">
interface Props {
  modelValue: boolean
  labels?: [string, string]
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  labels: () => ['Monthly', 'Annual'],
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const toggle = () => {
  if (!props.disabled) {
    emit('update:modelValue', !props.modelValue)
  }
}
</script>

<template>
  <div class="toggle-wrapper">
    <span :class="['label', { active: !modelValue }]">{{ labels[0] }}</span>
    
    <button
      type="button"
      role="switch"
      :aria-checked="modelValue"
      :disabled="disabled"
      :class="['toggle', { active: modelValue }]"
      @click="toggle"
    >
      <span class="toggle-thumb" />
    </button>
    
    <span :class="['label', { active: modelValue }]">{{ labels[1] }}</span>
  </div>
</template>

<style scoped>
.toggle-wrapper {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.label {
  font-size: 0.875rem;
  font-weight: 500;
  color: hsl(0 0% 45%);
  transition: color 0.15s ease;
}

.label.active {
  color: white;
}

.toggle {
  position: relative;
  width: 44px;
  height: 24px;
  background: hsl(0 0% 15%);
  border: 1px solid hsl(0 0% 20%);
  border-radius: 100px;
  cursor: pointer;
  transition: background 0.15s ease;
}

.toggle.active {
  background: white;
  border-color: white;
}

.toggle:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.toggle-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 18px;
  height: 18px;
  background: hsl(0 0% 50%);
  border-radius: 50%;
  transition: transform 0.15s ease, background 0.15s ease;
}

.toggle.active .toggle-thumb {
  transform: translateX(20px);
  background: black;
}
</style>
