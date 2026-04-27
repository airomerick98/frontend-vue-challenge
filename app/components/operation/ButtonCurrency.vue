<script setup lang="ts">
import BaseButton from '../BaseButton.vue'

type ButtonCurrencyProps = {
  label?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  fullWidth?: boolean
  bgClass?: string
  hoverBgClass?: string
  textClass?: string
  bgColor?: string
  hoverBgColor?: string
  textColor?: string
}

const props = withDefaults(
  defineProps<ButtonCurrencyProps>(),
  {
    type: 'button',
    fullWidth: false,
    bgColor: '#060F26',
    textColor: '#FFFFFF',
  }
)

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()

const handleClick = (event: MouseEvent) => emit('click', event)
</script>

<template>
  <BaseButton v-bind="props" @click="handleClick">
    <slot>
      {{ props.label }}
    </slot>
  </BaseButton>
</template>
