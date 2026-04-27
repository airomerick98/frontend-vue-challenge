<script setup lang="ts">
export type ExchangeTabValue = 'buy' | 'sell'

type ExchangeTabsProps = {
  modelValue: ExchangeTabValue
  buyRate: string | number
  sellRate: string | number
}

defineProps<ExchangeTabsProps>()

const emit = defineEmits<{
  'update:modelValue': [value: ExchangeTabValue]
}>()

const selectTab = (value: ExchangeTabValue) => {
  emit('update:modelValue', value)
}
</script>

<template>
  <div class="grid h-[78px] w-full grid-cols-2 overflow-hidden rounded-t-xl border border-slate-100 bg-white">
    <button
      type="button"
      class="flex items-center justify-center text-2xl font-extrabold transition sm:text-3xl"
      :class="
        modelValue === 'buy'
          ? 'bg-[#071127] text-white'
          : 'bg-white text-[#b4b4b4]'
      "
      @click="selectTab('buy')"
    >
      Compra: {{ buyRate }}
    </button>

    <button
      type="button"
      class="flex items-center justify-center border-l border-slate-100 text-2xl font-extrabold transition sm:text-3xl"
      :class="
        modelValue === 'sell'
          ? 'bg-[#071127] text-white'
          : 'bg-white text-[#b4b4b4]'
      "
      @click="selectTab('sell')"
    >
      Venta: {{ sellRate }}
    </button>
  </div>
</template>