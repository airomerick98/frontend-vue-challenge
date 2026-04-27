<script setup lang="ts">

import LoginBanner from '~/components/auth/LoginBanner.vue'
import LoginForm from '~/components/auth/LoginForm.vue'

// useSeoMeta({
//   title: 'Login'
// })

</script>

<template>

  <div
    class="
      min-h-screen
      flex
      bg-gray-100
    "
  >
  
    <div
      class="
        hidden
        md:flex
  
        md:w-1/2
        flex-shrink-0
      "
    >
  
      <LoginBanner />
  
    </div>
  
    <div
      class="
        w-full
        md:w-1/2
        flex-shrink-0
  
        flex
        items-center
        justify-center
  
        bg-white
  
        px-6
        md:px-12
      "
    >
  
      <LoginForm />
  
    </div>
  
  </div>
  
  </template>
