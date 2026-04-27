import { computed } from 'vue'
import { storeToRefs } from 'pinia'

import sourceFunds from '~~/mocks/sourceFunds.json'

type SourceFund = {
  name: string
  _id: string
}

export const useOperationFormController = () => {
  const operationFormStore = useOperationFormStore()

  const {
    fromBank,
    receiveAccount,
    fundsOrigin,
    bankAccounts,
    selectedBankAccountId,
    bankAccountCurrency,
    isBankAccountSelectModalOpen,
    isAddAccountModalOpen,

    addAccountType,
    addAccountBank,
    addAccountNumber,
    addAccountAlias,
    addAccountAcceptedOwner,
  } = storeToRefs(operationFormStore)

  const selectedBankAccount = computed(() =>
    bankAccounts.value.find((acc) => acc.id === selectedBankAccountId.value) || null
  )

  const receiveAccountDisplay = computed(() => {
    if (!selectedBankAccount.value) return 'Selecciona'
    return `${selectedBankAccount.value.alias} • ${selectedBankAccount.value.accountNumber}`
  })

  const sourceOptions = computed(() =>
    (sourceFunds as SourceFund[]).map((item) => ({
      label: `${item._id} - ${item.name}`,
      value: item._id,
    }))
  )

  return {
    fromBank,
    receiveAccount,
    fundsOrigin,
    sourceOptions,

    bankAccounts,
    selectedBankAccountId,
    bankAccountCurrency,
    isBankAccountSelectModalOpen,
    isAddAccountModalOpen,
    selectedBankAccount,
    receiveAccountDisplay,

    addAccountType,
    addAccountBank,
    addAccountNumber,
    addAccountAlias,
    addAccountAcceptedOwner,

    openBankAccountSelectModal: operationFormStore.openBankAccountSelectModal,
    closeBankAccountSelectModal: operationFormStore.closeBankAccountSelectModal,
    openAddAccountModal: operationFormStore.openAddAccountModal,
    closeAddAccountModal: operationFormStore.closeAddAccountModal,
    startAddAccountFlow: operationFormStore.startAddAccountFlow,
    selectBankAccount: operationFormStore.selectBankAccount,
    resetAddAccountForm: operationFormStore.resetAddAccountForm,
    saveNewBankAccount: operationFormStore.saveNewBankAccount,
    setBankAccountCurrency: operationFormStore.setBankAccountCurrency,
  }
}
