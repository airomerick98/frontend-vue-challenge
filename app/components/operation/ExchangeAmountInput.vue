<script setup lang="ts">
type CurrencyOption = {
  label: string
  value: string
}

type ExchangeAmountInputProps = {
  modelValue: string | number
  currency: string
  label: string
  currencies: CurrencyOption[]
  disabled?: boolean
  readonly?: boolean
}

withDefaults(defineProps<ExchangeAmountInputProps>(), {
  disabled: false,
  readonly: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'update:currency': [value: string]
}>()

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}

const handleCurrencyChange = (event: Event) => {
  const target = event.target as HTMLSelectElement
  emit('update:currency', target.value)
}
</script>

<template>
  <div
    class="grid h-[86px] w-full grid-cols-[1fr_190px] overflow-hidden rounded-lg bg-[#dfdfdf]"
  >
    <label class="flex min-w-0 flex-col justify-center px-8">
      <span class="text-xl font-extrabold leading-none text-[#071127]">
        {{ label }}
      </span>

      <input
        :value="modelValue"
        type="text"
        inputmode="decimal"
        :readonly="readonly"
        :disabled="disabled"
        class="mt-2 w-full bg-transparent text-3xl font-extrabold leading-none text-[#071127] outline-none placeholder:text-[#071127]/40 disabled:cursor-not-allowed"
        @input="handleInput"
      />
    </label>

    <div class="relative bg-[#071127]">
      <select
        :value="currency"
        :disabled="disabled"
        class="h-full w-full cursor-pointer appearance-none bg-transparent px-9 pr-14 text-3xl font-extrabold text-white outline-none disabled:cursor-not-allowed"
        @change="handleCurrencyChange"
      >
        <option
          v-for="option in currencies"
          :key="option.value"
          :value="option.value"
          class="text-slate-900"
        >
          {{ option.label }}
        </option>
      </select>

      <span
        class="pointer-events-none absolute right-8 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border-b-4 border-r-4 border-white"
      />
    </div>
  </div>
</template>