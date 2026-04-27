import { defineStore } from 'pinia'

export type LoginFormState = {
  email: string
  password: string
  remember: boolean
}

export const useLoginFormStore = defineStore('loginForm', {
  state: (): LoginFormState => ({
    email: '',
    password: '',
    remember: false,
  }),

  actions: {
    resetForm() {
      this.$reset()
    },
  },
})

