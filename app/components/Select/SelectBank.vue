<script setup lang="ts">
import { computed } from 'vue'

import BaseSelectField, { type SelectOption } from '~/components/BaseSelectField.vue'
import bankAccounts from '~~/mocks/bankAccounts.json'

type BankAccount = {
  name: string
  alias: string
  id: string
}

type BankLabelFormat = 'alias-name' | 'name' | 'alias'
type BankValueField = 'alias' | 'id'

const props = withDefaults(
  defineProps<{
    label?: string
    placeholder?: string
    disabled?: boolean
    error?: string
    labelFormat?: BankLabelFormat
    valueField?: BankValueField
  }>(),
  {
    label: 'Desde qué banco nos envías tu dinero ?',
    placeholder: 'Selecciona un banco',
    disabled: false,
    labelFormat: 'alias-name',
    valueField: 'alias',
  }
)

const model = defineModel<string | number | null>({ default: null })

const bankOptions = computed<SelectOption[]>(() =>
  (bankAccounts as BankAccount[]).map((bank) => {
    const label =
      props.labelFormat === 'name'
        ? bank.name
        : props.labelFormat === 'alias'
          ? bank.alias
          : `${bank.alias} - ${bank.name}`

    const value =
      props.valueField === 'id'
        ? bank.id
        : bank.alias

    return { label, value }
  })
)
</script>

<template>
  <BaseSelectField
    v-model="model"
    :label="label"
    :placeholder="placeholder"
    :disabled="disabled"
    :error="error"
    :options="bankOptions"
  />
</template>