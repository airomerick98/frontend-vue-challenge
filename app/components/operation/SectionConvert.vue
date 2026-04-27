<script setup lang="ts">
import BaseButton from '../BaseButton.vue';
import CouponTextField from './CouponTextField.vue';
import Exchange from './Exchange.vue';
import ExchangeAmountInput from './ExchangeAmountInput.vue';

const {
  tab,
  originCurrency,
  destinationCurrency,
  originAmount,
  destinationAmount,
  buyRateLabel,
  sellRateLabel,
  isCalculating,
  error,
  currencyOptions,
  setTab,
  setOriginAmount,
  setOriginCurrency,
  setDestinationCurrency,
  swapCurrencies,
} = useExchangeController()
</script>

<template>
    <section class="mx-auto w-full max-w-[620px]">
      <div class="overflow-hidden rounded-xl bg-white shadow-sm">
        <Exchange
          :model-value="tab"
          :buy-rate="buyRateLabel"
          :sell-rate="sellRateLabel"
          @update:modelValue="setTab"
        />
  
        <div class="px-6 pb-8 pt-9 sm:px-10">
          <p
            v-if="error"
            class="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
          >
            {{ error }}
          </p>

          <div class="relative space-y-5">
            <ExchangeAmountInput
              label="¿Cuánto envías?"
              :model-value="originAmount"
              :currency="originCurrency"
              :currencies="currencyOptions"
              :disabled="isCalculating"
              @update:modelValue="setOriginAmount"
              @update:currency="setOriginCurrency"
            />
  
            <button
              type="button"
              class="absolute left-1/2 top-[72px] z-10 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-white text-3xl font-bold text-[#071127] shadow-[0_8px_24px_rgba(15,23,42,0.20)] transition hover:scale-105"
              aria-label="Intercambiar monedas"
              @click="swapCurrencies"
            >
              ↻
            </button>
  
            <ExchangeAmountInput
              label="Entonces recibes"
              :model-value="destinationAmount"
              :currency="destinationCurrency"
              :currencies="currencyOptions"
              readonly
              disabled
            />
          </div>
  
          <div class="my-6 flex items-start justify-between gap-4 text-[#071127]">
            <p class="text-[18px] leading-tight">
              Ahorro estimado:
              <br />
              <span class="text-[18px] font-extrabold leading-tight">
                S/ 555.00
              </span>
            </p>
  
            <p class="text-right text-[18px] leading-tight">
              Koinks:
              <br />
              <span class="inline-flex items-center gap-1 text-[18px] font-extrabold leading-tight">
                <span class="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#071127] text-xs font-bold">
                  i
                </span>
                10,000
                <span>🪙</span>
              </span>
            </p>
          </div>
  
          <CouponTextField
            placeholder="Ingresa el cupón"
            button-label="APLICAR"
          />
  
          <div class="mt-9 flex items-center justify-center gap-3 text-center text-[17px] leading-tight text-[#071127]">
            <span class="text-2xl text-[#00cdbd]">
              ✯
            </span>
  
            <p>
              ¿Monto mayor a $5.000 o S/18.000?
              <br />
              <a
                href="#"
                class="font-extrabold underline decoration-2 underline-offset-2"
                @click.prevent
              >
                ¡Obtén un Tipo de Cambio Preferencial!
              </a>
            </p>
          </div>
        </div>
      </div>
  
      <BaseButton
        class="mt-10 h-16 w-full rounded-lg text-[16px] font-medium"
        bgColor="#00E3C2"
        textColor="#060F26" 
        label="INICIAR OPERACIÓN"
        @click="navigateTo('/operation.vue')"
      />
    </section>
  </template>
