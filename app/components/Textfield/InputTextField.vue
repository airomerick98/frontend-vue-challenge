<script setup lang="ts">
import ErrorTextField from "~/components/Textfield/base/ErrorTextField.vue"

// ============================
// Props
// ============================

interface Props {
  modelValue: string
  label: string
}

const props = defineProps<Props>()

// ============================
// Emits
// ============================

const emit = defineEmits<{
  (
    e: "update:modelValue",
    value: string,
    isValid: boolean
  ): void
}>()

// ============================
// Regex permitido
// ============================

const textRegex =
/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü0-9\s.,;:()'"¡!¿?\-_/]*$/

// ============================
// Handler
// ============================

const handleChange = (
  value: string,
  isValid: boolean
) => {

  emit(
    "update:modelValue",
    value,
    isValid
  )

}
</script>

<template>

<ErrorTextField
  :model-value="modelValue"
  :label="label"
  type="text"
  :regex="textRegex"
  :error-message="`Ingrese ${label} correctamente`"
  @update:modelValue="handleChange"
/>

</template>