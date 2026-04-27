<script setup lang="ts">
type ExchangeSummaryCardProps = {
  sentAmount: string
  receivedAmount: string
  appliedCoupon: string
  previousExchangeRate?: string
  currentExchangeRate: string
}

withDefaults(defineProps<ExchangeSummaryCardProps>(), {
  previousExchangeRate: '',
})
</script>

<template>
  <div class="w-full rounded-2xl bg-white px-6 py-5 shadow-sm">
    <div class="space-y-4">
      <div class="flex items-center justify-between gap-4">
        <span class="text-[18px] font-normal text-slate-900 sm:text-[22px]">
          Tú envías
        </span>
        <span class="text-[18px] font-extrabold text-[#0B1533] sm:text-[22px]">
          {{ sentAmount }}
        </span>
      </div>

      <div class="flex items-center justify-between gap-4">
        <span class="text-[18px] font-normal text-slate-900 sm:text-[22px]">
          Tú recibes
        </span>
        <span class="text-[18px] font-extrabold text-[#0B1533] sm:text-[22px]">
          {{ receivedAmount }}
        </span>
      </div>

      <div class="flex items-center justify-between gap-4">
        <span class="text-[18px] font-normal text-slate-900 sm:text-[22px]">
          Cupón aplicado
        </span>
        <span
          class="text-[18px] font-extrabold uppercase text-[#0B1533] sm:text-[22px]"
        >
          {{ appliedCoupon }}
        </span>
      </div>
    </div>

    <div class="my-5 h-px w-full bg-slate-300" />

    <div class="flex items-center justify-between gap-4">
      <span class="text-[18px] font-extrabold text-[#0B1533] sm:text-[22px]">
        Tipo de cambio utilizado
      </span>

      <div class="flex items-center gap-3">
        <span
          v-if="previousExchangeRate"
          class="text-[18px] font-extrabold text-[#E56A6A] line-through sm:text-[22px]"
        >
          {{ previousExchangeRate }}
        </span>

        <span class="text-[18px] font-extrabold text-[#0B1533] sm:text-[22px]">
          {{ currentExchangeRate }}
        </span>
      </div>
    </div>
  </div>
</template>