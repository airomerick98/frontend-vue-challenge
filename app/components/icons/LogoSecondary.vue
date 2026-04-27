<script setup lang="ts">

interface Props {
  width?: number
  height?: number
}

withDefaults(defineProps<Props>(), {
  width: 180
})

</script>

<template>

<img
  src="/images/logo-secundary.svg"
  alt="Kambista logo"
  :style="{ width: width + 'px', height: height + 'px' }"
/>

</template>