<script setup lang="ts">
import { computed, useId } from 'vue'

type CheckboxLinkText = {
  text: string
  href?: string
}

type BaseCheckboxProps = {
  id?: string
  modelValue: boolean
  text: string
  linkText: CheckboxLinkText
  error?: string
}

const props = defineProps<BaseCheckboxProps>()
const fallbackId = useId()
const checkboxId = computed(() => props.id ?? fallbackId)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.checked)
}
</script>

<template>
  <div class="w-full">
    <label
      :for="checkboxId"
      class="flex cursor-pointer items-start gap-3 text-[#111827]"
    >
      <input
        :id="checkboxId"
        type="checkbox"
        :checked="modelValue"
        class="mt-1 h-6 w-6 cursor-pointer rounded border-gray-400 accent-[#111827]"
        @change="handleChange"
      />

      <span class="text-lg leading-7 md:text-xl">
        {{ text }}

        <NuxtLink
          v-if="linkText.href"
          :to="linkText.href"
          class="font-bold underline decoration-2 underline-offset-4"
        >
          {{ linkText.text }}
        </NuxtLink>

        <span
          v-else
          class="font-bold underline decoration-2 underline-offset-4"
        >
          {{ linkText.text }}
        </span>
      </span>
    </label>

    <p
      v-if="error"
      class="mt-1 text-xs text-red-500"
    >
      {{ error }}
    </p>
  </div>
</template>
