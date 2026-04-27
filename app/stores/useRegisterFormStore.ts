import { defineStore } from 'pinia'

export type DocumentType = 'DNI' | 'CE' | 'PASAPORTE' | ''

export type RegisterFormState = {
  fullName: string
  documentType: DocumentType
  documentNumber: string
  phone: string
  birthDate: string
  bankAccountNumber: string
  acceptedTerms: boolean
  acceptedPersonalDataPolicy: boolean
  status: 'personal_data' | 'success'
}

export const useRegisterFormStore = defineStore('registerForm', {
  state: (): RegisterFormState => ({
    fullName: '',
    documentType: '',
    documentNumber: '',
    phone: '',
    birthDate: '',
    bankAccountNumber: '',
    acceptedTerms: false,
    acceptedPersonalDataPolicy: false,
    status: 'personal_data',
  }),

  actions: {
    markSuccess() {
      this.status = 'success'
    },

    startOver() {
      this.$reset()
    },

    resetForm() {
      this.$reset()
    },
  },
})
