<script setup lang="ts">
type CouponInputProps = {
  modelValue: string
  placeholder?: string
  buttonLabel?: string
  disabled?: boolean
  loading?: boolean
}

withDefaults(defineProps<CouponInputProps>(), {
  placeholder: 'Ingresa el cupón',
  buttonLabel: 'APLICAR',
  disabled: false,
  loading: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  apply: []
}>()

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}

const handleApply = () => {
  emit('apply')
}
</script>

<template>
  <div
    class="flex h-[64px] w-full overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_8px_14px_rgba(15,23,42,0.22)] sm:h-[72px]"
  >
    <div
      class="flex h-full w-[74px] shrink-0 items-center justify-center sm:w-[88px]"
    >
      <div
        class="flex h-11 w-11 rotate-[-12deg] items-center justify-center rounded-xl bg-slate-900 text-2xl font-bold text-white shadow-md sm:h-12 sm:w-12"
      >
        %
      </div>
    </div>

    <input
      :value="modelValue"
      type="text"
      :placeholder="placeholder"
      :disabled="disabled || loading"
      class="min-w-0 flex-1 bg-transparent px-2 text-center text-xl font-light tracking-wide text-slate-900 outline-none placeholder:text-slate-400 disabled:cursor-not-allowed disabled:opacity-70 sm:text-3xl"
      @input="handleInput"
      @keydown.enter.prevent="handleApply"
    />

    <button
      type="button"
      :disabled="disabled || loading"
      class="flex h-full min-w-[130px] shrink-0 items-center justify-center bg-[#071127] px-6 text-base font-medium tracking-wide text-white transition hover:bg-[#0d1933] disabled:cursor-not-allowed disabled:opacity-70 sm:min-w-[210px] sm:px-9 sm:text-2xl"
      @click="handleApply"
    >
      {{ loading ? '...' : buttonLabel }}
    </button>
  </div>
</template>