<script setup lang="ts">
export interface BaseTextFieldProps {

  modelValue: string

  label?: string

  placeholder?: string

  type?: string

  error?: string

  disabled?: boolean

}

// ============================
// Props
// ============================

const props = withDefaults(
  defineProps<BaseTextFieldProps>(),
  {
    type: "text"
  }
)

const emit = defineEmits<{
  (
    e: "update:modelValue",
    value: string
  ): void
}>()

// ============================
// Handlers
// ============================

const handleInput = (
  event: Event
) => {

  const target =
    event.target as HTMLInputElement

  emit(
    "update:modelValue",
    target.value
  )

}

</script>

<template>

<div class="w-full">

  <!-- Label -->

  <label
    v-if="label"
    class="
      block
      text-sm
      font-medium
      text-gray-600
      mb-2
    "
  >
    {{ label }}
  </label>

  <!-- Input -->

  <input

    :type="type"

    :value="modelValue"

    :placeholder="placeholder"

    :disabled="disabled"

    class="
      w-full
      px-4
      py-3

      rounded-lg

      bg-white
      border
      border-[#D8DDE8]

      text-sm
      text-gray-900

      outline-none
      transition

      focus:border-blue-500

      disabled:bg-gray-200
      disabled:cursor-not-allowed
    "

    :class="[
      error
        ? 'border-red-500 bg-red-50'
        : ''
    ]"

    @input="handleInput"

  />

  <p
    v-if="error"
    class="
      mt-1
      text-xs
      text-red-500
    "
  >
    {{ error }}
  </p>

</div>

</template>
