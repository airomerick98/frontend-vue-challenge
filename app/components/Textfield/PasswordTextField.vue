<script setup lang="ts">
import { ref, computed } from "vue"
import ErrorTextField from "~/components/Textfield/base/ErrorTextField.vue"

// ============================
// Props
// ============================

interface Props {
  modelValue: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (
    e: "update:modelValue",
    value: string,
    isValid: boolean
  ): void
}>()

// ============================
// Password visibility
// ============================

const isVisible = ref(false)

const toggleVisibility = () => {
  isVisible.value = !isVisible.value
}

// Cambia el tipo dinámicamente

const inputType = computed(() =>
  isVisible.value
    ? "text"
    : "password"
)

// ============================
// Regex Password
// ============================

const passwordRegex = /^.{6,}$/

// ============================
// Handlers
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

<div class="relative w-full">

  <!-- Input con validación -->

  <ErrorTextField
    :model-value="modelValue"
    label="Contraseña"
    :regex="passwordRegex"
    error-message="Ingrese una contraseña válida"
    :type="inputType"
    @update:modelValue="handleChange"
  />

  <!-- Icono ojo -->

  <button
    type="button"
    class="
      absolute
      right-3
      top-[38px]

      text-gray-500
      hover:text-gray-700
      transition
    "
    @click="toggleVisibility"
  >

    <!-- Ojo cerrado -->

    <span v-if="!isVisible">
      👁️
    </span>

    <!-- Ojo abierto -->

    <span v-else>
      🙈
    </span>

  </button>

</div>

</template>