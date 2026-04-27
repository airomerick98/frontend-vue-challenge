<script setup lang="ts">
import Header from '~/components/general/Header.vue';
useHead({
  title: 'Regístrate — Kambista',
})
</script>

<template>
    <div class="min-h-screen bg-[#f7f8fc]">
        <Header />
  
      <main class="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-8">
        <slot />
      </main>
    </div>
  </template>