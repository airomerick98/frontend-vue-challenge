<script setup lang="ts">
import { computed } from 'vue'

// ============================
// Types
// ============================

export interface BaseButtonProps {

  label?: string

  type?: "button" | "submit" | "reset"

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

// ============================
// Props
// ============================

const props = withDefaults(
  defineProps<BaseButtonProps>(),
  {
    type: "button",
    fullWidth: true,
    disabled: false,
    loading: false,
    bgColor: "#00DFC4",
    hoverBgColor: "#00c9b0",
    textColor: "#ffffff"
  }
)

const buttonStyle = computed(() => ({
  '--btn-bg': props.bgColor,
  '--btn-bg-hover': props.hoverBgColor,
  '--btn-text': props.textColor
}) as Record<string, string>)

// ============================
// Emits
// ============================

const emit = defineEmits<{
  (
    e: "click",
    event: MouseEvent
  ): void
}>()

// ============================
// Handler
// ============================

const handleClick = (
  event: MouseEvent
) => {

  if (props.disabled || props.loading)
    return

  emit("click", event)

}

</script>

<template>

<button

  :type="type"

  :disabled="disabled || loading"

  @click="handleClick"

  :style="buttonStyle"

  class="

    h-[52px]

    px-[16px]
    py-[16px]

    rounded-[8px]

    border
    border-[1px]
    border-transparent

    font-semibold
    text-sm

    uppercase
    tracking-wide

    transition-all
    duration-200

    flex
    items-center
    justify-center

    gap-[10px]

  "

  :class="[

    // Width

    fullWidth
      ? 'w-full'
      : 'w-auto',

    // Disabled state

    disabled
      ? 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-60'

      // Normal state

      : [
          'active:scale-[0.98]',
          bgClass || 'bg-[var(--btn-bg)]',
          textClass || 'text-[var(--btn-text)]',
          hoverBgClass || 'hover:bg-[var(--btn-bg-hover)]',
        ].join(' ')

  ]"

>

  <!-- Loading Spinner -->

  <span
    v-if="loading"
    class="

      w-5
      h-5

      border-2
      border-current
      border-t-transparent

      rounded-full

      animate-spin

    "
  />

  <!-- Label -->

  <span v-else>

    <slot>
      {{ label }}
    </slot>

  </span>

</button>

</template>
