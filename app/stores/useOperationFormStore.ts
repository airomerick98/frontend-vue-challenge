import { defineStore } from 'pinia'

export type SelectOption = {
  label: string
  value: string | number
}

export type BankAccountCurrency = 'PEN' | 'USD'

export type BankAccountOption = {
  id: number | string
  alias: string
  accountNumber: string
  currency: BankAccountCurrency
  bank?: string | null
  accountType?: string | number | null
}

export type OperationFormState = {
  fromBank: string | null
  receiveAccount: string | null
  fundsOrigin: string | number | null

  // Bank accounts
  bankAccounts: BankAccountOption[]
  selectedBankAccountId: number | string | null
  bankAccountCurrency: BankAccountCurrency
  isBankAccountSelectModalOpen: boolean
  isAddAccountModalOpen: boolean

  // Add account form
  addAccountType: string | number | null
  addAccountBank: string | null
  addAccountNumber: string
  addAccountAlias: string
  addAccountAcceptedOwner: boolean
}

export const useOperationFormStore = defineStore('operationForm', {
  state: (): OperationFormState => ({
    fromBank: null,
    receiveAccount: null,
    fundsOrigin: null,

    bankAccounts: [
      {
        id: 1,
        alias: 'Alias - PEN',
        accountNumber: '4444444444444444',
        currency: 'PEN',
        bank: null,
        accountType: null,
      },
      {
        id: 2,
        alias: 'Alias - Soles',
        accountNumber: '4444444444444444',
        currency: 'PEN',
        bank: null,
        accountType: null,
      },
      {
        id: 3,
        alias: 'Mi BCP',
        accountNumber: '4444444444444444',
        currency: 'PEN',
        bank: null,
        accountType: null,
      },
    ],
    selectedBankAccountId: null,
    bankAccountCurrency: 'PEN',
    isBankAccountSelectModalOpen: false,
    isAddAccountModalOpen: false,

    addAccountType: null,
    addAccountBank: null,
    addAccountNumber: '',
    addAccountAlias: '',
    addAccountAcceptedOwner: false,
  }),

  actions: {
    setBankAccountCurrency(currency: BankAccountCurrency) {
      this.bankAccountCurrency = currency
    },

    openBankAccountSelectModal() {
      this.isBankAccountSelectModalOpen = true
    },

    closeBankAccountSelectModal() {
      this.isBankAccountSelectModalOpen = false
    },

    openAddAccountModal() {
      this.isAddAccountModalOpen = true
    },

    closeAddAccountModal() {
      this.isAddAccountModalOpen = false
    },

    startAddAccountFlow() {
      this.closeBankAccountSelectModal()
      this.openAddAccountModal()
    },

    selectBankAccount(account: BankAccountOption) {
      this.selectedBankAccountId = account.id
      this.receiveAccount = String(account.id)
      this.closeBankAccountSelectModal()
    },

    resetAddAccountForm() {
      this.addAccountType = null
      this.addAccountBank = null
      this.addAccountNumber = ''
      this.addAccountAlias = ''
      this.addAccountAcceptedOwner = false
    },

    saveNewBankAccount(payload: {
      alias: string
      accountNumber: string
      currency: BankAccountCurrency
      bank?: string | null
      accountType?: string | number | null
    }) {
      const nextId =
        this.bankAccounts.reduce((max, item) => {
          const asNumber = typeof item.id === 'number' ? item.id : Number(item.id)
          return Number.isFinite(asNumber) ? Math.max(max, asNumber) : max
        }, 0) + 1

      const newAccount: BankAccountOption = {
        id: nextId,
        alias: payload.alias,
        accountNumber: payload.accountNumber,
        currency: payload.currency,
        bank: payload.bank ?? null,
        accountType: payload.accountType ?? null,
      }

      this.bankAccounts = [newAccount, ...this.bankAccounts]
      this.selectedBankAccountId = newAccount.id
      this.receiveAccount = String(newAccount.id)

      this.closeAddAccountModal()
      this.resetAddAccountForm()
    },

    resetForm() {
      this.$reset()
    },
  },
})
