<script setup lang="ts">
import BankAccountSelectModal from './BankAccountSelectModal.vue'

const {
  bankAccounts,
  bankAccountCurrency,
  selectedBankAccountId,
  isBankAccountSelectModalOpen,
  closeBankAccountSelectModal,
  startAddAccountFlow,
  selectBankAccount,
} = useOperationFormController()
</script>

<template>
  <BankAccountSelectModal
    :open="isBankAccountSelectModalOpen"
    :currency="bankAccountCurrency"
    :accounts="bankAccounts"
    :selectedAccountId="selectedBankAccountId"
    @close="closeBankAccountSelectModal"
    @add="startAddAccountFlow"
    @select="selectBankAccount"
  />
</template>

