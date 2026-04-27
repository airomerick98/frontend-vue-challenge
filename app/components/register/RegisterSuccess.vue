<script setup lang="ts">
defineProps<{
  fullName?: string
}>()

const emit = defineEmits<{
  continue: []
}>()
</script>

<template>
  <section class="flex w-full flex-col items-center justify-center px-6 py-12 text-center">
    <img
      src="/images/operation/succes.svg"
      alt="Registro exitoso"
      class="h-[140px] w-auto"
    />

    <h1 class="mt-8 text-2xl font-bold leading-tight text-[#0a1325] sm:text-3xl">
      ¡Felicitaciones<span v-if="fullName"> {{ fullName.split(' ')[0] }}</span>, tu perfil ha sido creado!
    </h1>

    <p class="mt-4 max-w-[420px] text-sm font-medium text-[#6b7280] sm:text-base">
      Ya puedes empezar a Kambiar con la mejor tasa del mercado
    </p>

    <div class="mt-10 w-full max-w-[360px]">
      <BaseButton
        label="CONTINUAR"
        bgColor="#00E3C2"
        textColor="#060F26"
        @click="emit('continue')"
      />
    </div>
  </section>
</template>

