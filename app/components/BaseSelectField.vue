<script setup lang="ts">

// ============================
// Types
// ============================

export interface SelectOption {

  label: string
  value: string | number

}

export interface BaseSelectProps {

  modelValue: string | number | null

  label?: string

  placeholder?: string

  options: SelectOption[]

  error?: string

  disabled?: boolean

}

// ============================
// Props
// ============================

const props =
  defineProps<BaseSelectProps>()

// ============================
// Emits
// ============================

const emit =
  defineEmits<{
    (
      e: "update:modelValue",
      value: string | number
    ): void
}>()

// ============================
// Handler
// ============================

const handleChange = (
  event: Event
) => {

  const target =
    event.target as HTMLSelectElement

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
      mb-2
      text-[#666666]
    "
  >

    {{ label }}

  </label>

  <!-- Select -->

  <div class="relative">

    <select

      :value="modelValue"

      :disabled="disabled"

      class="
        w-full
        px-4
        py-3

        rounded-lg

        bg-white

        border
        border-[#E5E5E5]

        text-sm
        text-gray-900

        outline-none
        transition

        focus:border-blue-500

        disabled:bg-gray-100
        disabled:cursor-not-allowed
      "

      :class="[

        error
          ? 'border-red-500 bg-red-50'
          : '',

        !modelValue
          ? 'text-[#A7A7A7]'
          : 'text-gray-900'

      ]"

      @change="handleChange"

    >

      <!-- Placeholder -->

      <option
        v-if="placeholder"
        disabled
        value=""
      >

        {{ placeholder }}

      </option>

      <!-- Options -->

      <option

        v-for="option in options"

        :key="option.value"

        :value="option.value"

        class="text-gray-900"

      >

        {{ option.label }}

      </option>

    </select>

  </div>

  <!-- Error -->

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