<script setup lang="ts">
import LogoSecondary from '~/components/icons/LogoSecondary.vue'

const goToLogin = () => navigateTo('/auth')
</script>

<template>
<header class="bg-white">
    <div class="mx-auto flex h-[74px] w-full max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <NuxtLink to="/" class="flex items-center">
            <LogoSecondary :width="200" :height="140" />
        </NuxtLink>

      <button
        class="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-slate-800"
        @click="goToLogin"
      >
        <svg class="h-4 w-4 text-slate-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        Volver
      </button>
    </div>
  </header>
</template>