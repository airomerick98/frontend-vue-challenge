<script setup lang="ts">
import { computed } from 'vue'

export type BankAccountOption = {
  id: number | string
  alias: string
  accountNumber: string
  currency: 'PEN' | 'USD'
}

const props = defineProps<{
  open: boolean
  currency: 'PEN' | 'USD'
  accounts: BankAccountOption[]
  selectedAccountId?: number | string | null
}>()

const emit = defineEmits<{
  close: []
  select: [account: BankAccountOption]
  add: []
}>()

const currencyLabel = computed(() => {
  return props.currency === 'PEN' ? 'Soles' : 'Dólares'
})

const filteredAccounts = computed(() => {
  return props.accounts.filter(account => account.currency === props.currency)
})

const selectAccount = (account: BankAccountOption) => {
  emit('select', account)
  emit('close')
}

const openAddAccount = () => {
  emit('add')
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 px-4 py-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bank-account-select-title"
    >
      <div
        class="absolute inset-0"
        aria-hidden="true"
        @click="emit('close')"
      />

      <section
        class="relative z-10 w-full max-w-[560px] overflow-hidden rounded-b-2xl rounded-t-xl bg-white shadow-xl"
      >
        <header class="flex items-start justify-between bg-[#071127] px-8 py-6 text-white">
          <div>
            <h2
              id="bank-account-select-title"
              class="text-3xl font-light leading-none tracking-wide"
            >
              Cuentas
              <strong class="font-extrabold">
                {{ currencyLabel }}
              </strong>
            </h2>

            <p class="mt-4 text-xl font-light leading-none">
              Selecciona tu cuenta de destino
            </p>
          </div>

          <button
            type="button"
            class="flex h-8 w-8 shrink-0 items-center justify-center text-4xl font-light leading-none text-white transition hover:opacity-70"
            aria-label="Cerrar"
            @click="emit('close')"
          >
            ×
          </button>
        </header>

        <div class="bg-white">
          <button
            v-for="account in filteredAccounts"
            :key="account.id"
            type="button"
            class="block w-full px-10 py-5 text-left transition hover:bg-[#f2f2f2]"
            :class="{
              'bg-[#dedede]': selectedAccountId === account.id,
            }"
            @click="selectAccount(account)"
          >
            <p class="text-[22px] font-medium leading-tight text-[#071127]">
              {{ account.alias }}
            </p>

            <p class="mt-2 text-[18px] font-light leading-tight text-[#777777]">
              {{ account.accountNumber }}
            </p>
          </button>

          <div
            v-if="filteredAccounts.length === 0"
            class="px-10 py-8 text-center text-[17px] text-[#777777]"
          >
            No tienes cuentas registradas en {{ currencyLabel }}.
          </div>

          <div class="px-10">
            <div class="mx-auto h-px w-[72%] bg-slate-200" />
          </div>

          <button
            type="button"
            class="flex w-full items-center gap-6 px-10 py-8 text-left transition hover:bg-[#f7f7f7]"
            @click="openAddAccount"
          >
            <span
              class="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border-2 border-[#071127] text-3xl font-bold leading-none text-[#071127]"
            >
              +
            </span>

            <span class="text-[22px] font-medium text-[#071127]">
              Agregar cuenta
            </span>
          </button>
        </div>
      </section>
    </div>
  </Teleport>
</template>
