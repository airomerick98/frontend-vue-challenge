<script setup lang="ts">
import IconLogo from '~/components/icons/Logo.vue'

interface Feature {
  title: string
  description: string
  icon: string
}

const features: Feature[] = [

  {
    title: "Cotiza tu operación",
    description:
      "Utiliza la calculadora para verificar el Tipo de Cambio en tiempo real",
    icon: "/images/auth/calculator.png"
  },

  {
    title: "Realiza la transferencia",
    description:
      "Envía desde tu banco el dinero que desees cambiar a la cuenta de Kambista indicada",
    icon: "/images/auth/transfer.png"
  },

  {
    title: "Obtén tu dinero",
    description:
      "El dinero será depositado en tu cuenta de destino",
    icon: "/images/auth/wallet.png"
  }

]

</script>

<template>

  <section
  class="
  w-full
  h-full

  min-h-[280px]
  md:min-h-screen

  flex
  flex-col
  justify-center

  px-10
  py-12

  text-white
"

  
    style="
      background: linear-gradient(
        20.06deg,
        #182233 26.91%,
        #1D2744 45.75%,
        #293571 83.1%,
        #344197 110.93%
      );
    "
  
  >

    <div class="w-full max-w-xl mx-auto">
  
    <!-- Logo -->
  
    <div class="mb-12">
  
      <IconLogo :width="310" />
  
    </div>
  
    <!-- Feature list -->
  
    <div class="space-y-10">
  
      <div
        v-for="(feature, index) in features"
        :key="index"
        class="flex items-start gap-4"
      >
  
        <!-- Icon -->
  
        <img
          :src="feature.icon"
          alt="feature icon"
          class="w-14 h-14"
        />
  
        <!-- Text -->
  
        <div>
  
          <!-- Title -->
  
          <h3
            class="
              font-semibold
              text-lg
              mb-1
            "
          >
  
            {{ feature.title }}
  
          </h3>
  
          <!-- Description -->
  
          <p
            class="
              text-sm
              text-gray-300
              max-w-sm
            "
          >
  
            {{ feature.description }}
  
          </p>
  
        </div>
  
      </div>
  
    </div>

    </div>
  
  </section>
  
  </template>
