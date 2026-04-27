<script setup lang="ts">
import BaseButton from '../BaseButton.vue';

const updateTime = '13:15'

const transferDetails = [
  { label: 'Banco', value: 'Interbank' },
  { label: 'Monto', value: 'S/ 1,000.00' },
  { label: 'Número de cuenta', value: '2010100000000000', copyable: true },
  { label: 'RUC', value: '20601708141' },
  { label: 'Titular de la cuenta', value: 'Kambista SAC' },
  { label: 'Tipo de cuenta', value: 'Corriente' },
]

// const goToConstancia = () => {
//   navigateTo({
//     path: route.path,
//     query: {
//       ...route.query,
//       view: 'constancia',
//     },
//   })
// }
</script>

<template>
    <p class="text-center text-[16px] text-[#666666]">
      El tipo de cambio podría actualizarse a las:
      <span class="ml-2 font-bold text-[#666666]">{{ updateTime }}</span>
    </p>

    <div class="mt-6 rounded-2xl border border-[#e6e8ee] bg-white px-6 py-10 sm:px-12">
      <img
        src="/images/operation/validate.svg"
        alt="icono validacion"
      />

      <h2 class="mt-6 text-center text-[34px] font-bold leading-none text-[#0a1325]">
        Transfiere a Kambista
      </h2>

      <p class="mx-auto mt-4 max-w-[560px] text-center text-[18px] leading-snug text-[#666666]">
        Transfiere desde tu app bancaria y guarda el
        <span class="font-bold underline underline-offset-4">número o código de operación</span>
        para el siguiente paso.
      </p>

      <div class="mx-auto mt-10 w-full max-w-[640px] rounded-xl border border-[#D8DDE8] bg-white px-6 py-5">
        <div class="space-y-3">
          <div
            v-for="row in transferDetails"
            :key="row.label"
            class="flex items-center justify-between gap-6"
          >
            <p class="text-[14px] font-semibold text-[#666666]">
              {{ row.label }}
            </p>

            <div class="flex items-center gap-3">
              <p class="text-[16px] font-bold text-[#0a1325]">
                {{ row.value }}
              </p>

              <button
                v-if="row.copyable"
                type="button"
                class="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#D8DDE8] text-[#666666] hover:bg-[#F7F8FC]"
                aria-label="Copiar"
              >
                <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 8h10v12H8z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 16H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-10">
      <div class="mx-auto w-full max-w-[680px]">
        <BaseButton
          label="YA HICE MI TRANSFERENCIA"
          bgColor="#00E3C2"
          textColor="#060F26"
          @click=""
        />
      </div>
    </div>
</template>