<script setup lang="ts">

import BaseTextField from '~/components/Textfield/base/BaseTextField.vue'

// ============================
// Types
// ============================

interface Props {

  modelValue: string

  label: string

  regex: RegExp

  errorMessage?: string

  type?: string

  placeholder?: string

  disabled?: boolean

}

// ============================
// Props
// ============================

const props = withDefaults(
  defineProps<Props>(),
  {
    type: "text",
    errorMessage: "Formato inválido"
  }
)

// ============================
// Emits
// ============================

const emit = defineEmits<{

  (
    e: "update:modelValue",
    value: string
  ): void

  (
    e: "validation",
    isValid: boolean
  ): void

}>()

// ============================
// Computed validation
// ============================

const isValid = computed(() => {

  return props.regex.test(
    props.modelValue
  )

})

const hasError = computed(() => {

  return (
    !isValid.value &&
    props.modelValue.length > 0
  )

})

// ============================
// Handlers
// ============================

const handleChange = (
  value: string
) => {

  emit(
    "update:modelValue",
    value
  )

  const valid =
    props.regex.test(value)

  emit(
    "validation",
    valid
  )

}

</script>

<template>

<BaseTextField

  :modelValue="modelValue"

  :label="label"

  :type="type"

  :placeholder="placeholder"

  :disabled="disabled"

  :error="hasError ? errorMessage : ''"

  @update:modelValue="handleChange"

/>

</template>