<script setup lang="ts">

interface Props {
  width?: number
}

withDefaults(defineProps<Props>(), {
  width: 180
})

</script>

<template>

<img
  src="/images/logo.svg"
  alt="Kambista logo"
  :style="{ width: width + 'px' }"
/>

</template>