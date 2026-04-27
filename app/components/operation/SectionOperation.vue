<script setup lang="ts">
import BaseButton from '../BaseButton.vue'
import ExchangeSummaryCard from './ExchangeSummaryCard.vue'
import SelectBank from '../Select/SelectBank.vue'
import BankAccountSelectModalContainer from './BankAccountSelectModalContainer.vue'
import AddAccountModal from './AddAccountModal.vue'

const {
  fromBank,
  fundsOrigin,
  sourceOptions,
  receiveAccountDisplay,
  openBankAccountSelectModal,
} = useOperationFormController()
</script>

<template>
  <section class="mx-auto w-full max-w-[620px]">
    <ExchangeSummaryCard />
    <BaseAlert
      text="Tiempo estimado de espera BCP, Interbank, BanBif, y Pinchincha: 15 minutos (Aplica para cualquier monto). Otros bancos 1 día util."
      type="primary"
    />
    <SelectBank v-model="fromBank" />
    <div class="w-full">
      <label
        class="
          block
          text-sm
          font-medium
          mb-2
          text-[#666666]
        "
      >
        En qué cuenta deseas recibir tu dinero ?
      </label>

      <button
        type="button"
        class="
          w-full
          px-4
          py-3

          rounded-lg

          bg-white

          border
          border-[#E5E5E5]

          text-sm

          outline-none
          transition

          focus:border-blue-500

          flex
          items-center
          justify-between
          gap-3
        "
        @click="openBankAccountSelectModal"
      >
        <span
          class="min-w-0 truncate"
          :class="receiveAccountDisplay === 'Selecciona' ? 'text-[#A7A7A7]' : 'text-gray-900'"
        >
          {{ receiveAccountDisplay }}
        </span>

        <svg class="h-5 w-5 shrink-0 text-[#666666]" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </div>

    <BaseAlert
      text="Recuerda que las cuentas deben estar a tu nombre. Kambista no transfiere a cuenta de terceros."
      type="info"
    />

    <BaseSelectField
        v-model="fundsOrigin"
        label="Origen de fondos"
        placeholder="Selecciona un origen"
        :options="sourceOptions"
    />

	    <BaseButton
	        bgColor="#00E3C2"
	        textColor="#060F26" 
	        label="CONTINUAR"
	        @click=""
	    />

      <BankAccountSelectModalContainer />
      <AddAccountModal />
	  </section>
</template>
