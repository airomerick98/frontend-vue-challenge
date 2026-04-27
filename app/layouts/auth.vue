<script setup lang="ts">

</script>

<template>

<div
  class="
    min-h-screen
    flex
    flex-col
    md:flex-row
  "
>

  <!-- Banner -->

  <AuthBanner />

  <!-- Content -->

  <main
    class="
      flex-1
      flex
      items-center
      justify-center

      bg-gray-50

      px-6
      py-10
    "
  >

    <slot />

  </main>

</div>

</template>