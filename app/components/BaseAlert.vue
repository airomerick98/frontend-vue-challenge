<script setup lang="ts">


type AlertType =
  | "primary"
  | "info"

export interface BaseAlertProps {

  text: string

  type?: AlertType

  closable?: boolean

}

const props =
  withDefaults(
    defineProps<BaseAlertProps>(),
    {
      type: "primary",
      closable: false
    }
  )


const emit =
  defineEmits<{
    (e: "close"): void
}>()

const alertConfig = {

  primary: {

    bg: "bg-[#D2E9FF]",
    text: "text-[#082774]",
    icon: "/images/icon-circle-info.svg"

  },

  info: {

    bg: "bg-[#F9F0E9]",
    text: "text-[#7B3F0A]",
    icon: "/images/icon-circle-alert.svg"

  }

}

const current =
  alertConfig[props.type]

</script>

<template>

<div

  class="
    w-full

    flex
    items-start
    gap-3

    px-4
    py-3

    rounded-lg
  "

  :class="current.bg"

>

  <!-- Icon automático por type -->

  <img

    :src="current.icon"

    alt="alert icon"

    class="
      w-5
      h-5
      mt-[2px]
      shrink-0
    "

  />

  <!-- Text -->

  <p

    class="
      text-sm
      leading-relaxed
      flex-1
    "

    :class="current.text"

  >

    {{ text }}

  </p>

  <!-- Close button -->

  <button

    v-if="closable"

    @click="emit('close')"

    class="
      text-lg
      leading-none
      hover:opacity-70
      transition
    "

    :class="current.text"

  >

    ✕

  </button>

</div>

</template>