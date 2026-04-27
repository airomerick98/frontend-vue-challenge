<script setup lang="ts">
import BaseButton from '../BaseButton.vue'

const kambistaCode = 'km20ttfff'
const amountToReceive = 'S/ 343.00'
const estimatedWait = '20h 15min'
</script>

<template>
  <section class="mx-auto w-full max-w-[760px] px-4 py-10">
    <div class="rounded-2xl border border-[#e6e8ee] bg-white px-6 py-10 sm:px-12">
      <img
        src="/images/operation/succes.svg"
        alt="constancia enviada"
        class="mx-auto h-[150px] w-auto"
      />

      <h1 class="mt-6 text-center text-[34px] font-bold leading-none text-[#0a1325]">
        ¡Constancia enviada!
      </h1>

      <div class="mx-auto mt-10 w-full max-w-[640px] space-y-6">
        <div class="flex items-baseline justify-between gap-6">
          <p class="text-lg font-semibold text-[#666666]">Código Kambista</p>
          <p class="text-lg font-bold text-[#0a1325]">{{ kambistaCode }}</p>
        </div>

        <p class="text-sm text-[#666666]">
          *Usa tu código para dar seguimiento a tu operación.
        </p>

        <div class="flex items-baseline justify-between gap-6">
          <p class="text-lg font-semibold text-[#666666]">Monto a recibir</p>
          <p class="text-lg font-bold text-[#0a1325]">{{ amountToReceive }}</p>
        </div>

        <div class="flex items-baseline justify-between gap-6">
          <p class="text-lg font-semibold text-[#666666]">Tiempo estimado de espera</p>
          <p class="text-lg font-bold text-[#0a1325]">{{ estimatedWait }}</p>
        </div>
      </div>
    </div>

    <div class="mt-6 overflow-hidden rounded-2xl">
      <img
        src="/images/banner-discount.svg"
        alt="banner descuentos"
        class="h-auto w-full"
      />
    </div>

    <p class="mx-auto mt-8 max-w-[560px] text-center text-[18px] leading-snug text-[#666666]">
      Verificaremos tu operación. Puedes ver su estado en “Mis operaciones”.
    </p>

    <div class="mt-10">
      <div class="mx-auto w-full max-w-[680px]">
        <BaseButton
          label="VOLVER A INICIO"
          bgColor="#00E3C2"
          textColor="#060F26"
        />
      </div>
    </div>
  </section>
</template>
