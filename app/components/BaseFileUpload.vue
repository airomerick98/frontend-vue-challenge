<script setup lang="ts">
type BaseFileUploadProps = {
  modelValue: File | null
  label?: string
  placeholder?: string
  maxSizeMb?: number
  accept?: string
  error?: string
  disabled?: boolean
}

const props = withDefaults(defineProps<BaseFileUploadProps>(), {
  label: 'Sube el archivo de tu constancia',
  placeholder: 'Selecciona archivo',
  maxSizeMb: 10,
  accept: '',
  error: '',
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: File | null]
  invalid: [message: string]
}>()

const fileInput = ref<HTMLInputElement | null>(null)
const localError = ref('')

const selectedFileName = computed(() => {
  return props.modelValue?.name || props.placeholder
})

const visibleError = computed(() => {
  return props.error || localError.value
})

const openFileSelector = () => {
  if (props.disabled) {
    return
  }

  fileInput.value?.click()
}

const handleFileChange = (event: Event) => {
  localError.value = ''

  const target = event.target as HTMLInputElement
  const file = target.files?.[0] || null

  if (!file) {
    emit('update:modelValue', null)
    return
  }

  const maxSizeInBytes = props.maxSizeMb * 1024 * 1024

  if (file.size > maxSizeInBytes) {
    const message = `El archivo no debe superar los ${props.maxSizeMb} Mb`

    localError.value = message
    emit('update:modelValue', null)
    emit('invalid', message)

    target.value = ''
    return
  }

  emit('update:modelValue', file)
}
</script>

<template>
  <div
    class="w-full rounded-xl border border-slate-200 bg-white px-6 py-5"
    :class="{
      'border-red-400': visibleError,
      'opacity-70': disabled,
    }"
  >
    <label class="block text-xl font-normal tracking-wide text-[#0B1533]">
      {{ label }}
    </label>

    <button
      type="button"
      class="mt-5 flex h-14 w-full items-center justify-between rounded-xl border border-slate-300 bg-white px-5 text-left transition hover:border-slate-400 disabled:cursor-not-allowed"
      :disabled="disabled"
      @click="openFileSelector"
    >
      <span
        class="truncate text-lg tracking-wide"
        :class="modelValue ? 'text-[#0B1533]' : 'text-[#777777]'"
      >
        {{ selectedFileName }}
      </span>

      <span class="ml-4 flex shrink-0 items-center justify-center text-[#0B1533]">
        <svg
          width="34"
          height="30"
          viewBox="0 0 34 30"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3 26.5H31V3.5H3V26.5Z"
            stroke="currentColor"
            stroke-width="2"
            stroke-linejoin="round"
          />
          <path
            d="M5.5 24L13 15.5L18.5 21L22.5 16.5L29.5 24"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <circle
            cx="24.5"
            cy="9.5"
            r="2.5"
            fill="currentColor"
          />
          <circle
            cx="30"
            cy="24"
            r="4"
            fill="currentColor"
          />
          <path
            d="M30 21.8V26.2"
            stroke="white"
            stroke-width="1.6"
            stroke-linecap="round"
          />
          <path
            d="M27.8 24H32.2"
            stroke="white"
            stroke-width="1.6"
            stroke-linecap="round"
          />
        </svg>
      </span>
    </button>

    <input
      ref="fileInput"
      type="file"
      class="hidden"
      :accept="accept"
      :disabled="disabled"
      @change="handleFileChange"
    />

    <p
      v-if="visibleError"
      class="mt-3 text-sm text-red-600"
    >
      {{ visibleError }}
    </p>

    <p
      v-else
      class="mt-3 text-base text-[#666666]"
    >
      *Tamaño máximo permitido del archivo {{ maxSizeMb }} Mb
    </p>
  </div>
</template>