import { defineStore } from 'pinia'

export type AuthState = {
  userEmail: string | null
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    userEmail: null,
  }),

  getters: {
    isAuthenticated: (state) => Boolean(state.userEmail),
  },

  actions: {
    login(email: string) {
      this.userEmail = email
    },

    logout() {
      this.userEmail = null
    },
  },
})

