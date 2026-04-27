<script setup lang="ts">
import { ref } from 'vue'

import BaseFileUpload from '../BaseFileUpload.vue';
import BaseButton from '../BaseButton.vue';

const receiptFile = ref<File | null>(null)
</script>

<template>
  <section class="mx-auto w-full max-w-[760px] px-4 py-10">
    <div class="rounded-2xl border border-[#e6e8ee] bg-white px-6 py-10 sm:px-12">
      <img
        src="/images/operation/transfer.svg"
        alt="icono constancia"
        class="mx-auto h-[90px] w-auto"
      />

      <h2 class="mt-6 text-center text-[34px] font-bold leading-none text-[#0a1325]">
        Envía tu constancia
      </h2>

      <p class="mx-auto mt-4 max-w-[520px] text-center text-[20px] leading-snug text-[#666666]">
        Adjunta la constancia de tu transferencia para poder verificar tu operación.
      </p>

      <div class="mx-auto mt-10 w-full max-w-[640px]">
        <BaseFileUpload v-model="receiptFile" />
      </div>

      <div class="mx-auto mt-10 w-full max-w-[640px] text-[#666666]">
        <p class="text-lg font-medium">Recuerda:</p>

        <ul class="mt-2 list-disc space-y-1 pl-5 text-base leading-relaxed">
          <li>
            El voucher enviado debe tener <span class="font-bold">el monto, datos, del beneficiario, fecha y hora</span>.
          </li>
          <li>El voucher debe ser legible.</li>
          <li>
            Archivos permitidos <span class="font-bold">imágenes, word y PDF</span>.
          </li>
        </ul>
      </div>
    </div>

    <div class="mt-10">
      <BaseButton
        label="ENVIAR CONSTANCIA"
        bgColor="#00E3C2"
        textColor="#060F26"
      />
    </div>
  </section>
</template>
