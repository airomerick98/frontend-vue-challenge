import { defineStore } from 'pinia'

export type ExchangeTab = 'buy' | 'sell'
export type Currency = 'PEN' | 'USD'

export type ExchangeState = {
  tab: ExchangeTab

  originCurrency: Currency
  destinationCurrency: Currency

  originAmount: string
  destinationAmount: string

  buyRate: number | null
  sellRate: number | null

  usedRate: number | null
  isLoadingRates: boolean
  isCalculating: boolean
  error: string | null
}

export const useExchangeStore = defineStore('exchange', {
  state: (): ExchangeState => ({
    tab: 'buy',

    originCurrency: 'PEN',
    destinationCurrency: 'USD',

    originAmount: '',
    destinationAmount: '',

    buyRate: null,
    sellRate: null,

    usedRate: null,
    isLoadingRates: false,
    isCalculating: false,
    error: null,
  }),

  actions: {
    setTab(tab: ExchangeTab) {
      this.tab = tab

      if (tab === 'buy') {
        this.originCurrency = 'PEN'
        this.destinationCurrency = 'USD'
      } else {
        this.originCurrency = 'USD'
        this.destinationCurrency = 'PEN'
      }

      this.originAmount = ''
      this.destinationAmount = ''
      this.usedRate = null
    },

    swapCurrencies() {
      const tmp = this.originCurrency
      this.originCurrency = this.destinationCurrency
      this.destinationCurrency = tmp

      this.originAmount = ''
      this.destinationAmount = ''
      this.usedRate = null
    },

    setOriginAmount(amount: string) {
      this.originAmount = amount
    },

    setDestinationAmount(amount: string) {
      this.destinationAmount = amount
    },

    async fetchCurrentRates() {
      try {
        this.isLoadingRates = true
        this.error = null

        const response = await $fetch<{
          success: boolean
          data: { buyRate: number | null; sellRate: number | null }
        }>('/api/exchange/current')

        this.buyRate = response.data.buyRate
        this.sellRate = response.data.sellRate
      } catch {
        this.error = 'No pudimos obtener el tipo de cambio. Inténtalo nuevamente.'
      } finally {
        this.isLoadingRates = false
      }
    },

    async calculate() {
      const normalizedAmount = Number(String(this.originAmount).replace(',', '.'))

      if (!Number.isFinite(normalizedAmount) || normalizedAmount <= 0) {
        this.destinationAmount = ''
        this.usedRate = null
        return
      }

      try {
        this.isCalculating = true
        this.error = null

        const response = await $fetch<{
          success: boolean
          data: {
            originAmount: number | null
            destinationAmount: number | null
            exchangeRate: number | null
          }
        }>('/api/exchange/calculates', {
          query: {
            originCurrency: this.originCurrency,
            destinationCurrency: this.destinationCurrency,
            amount: normalizedAmount,
            active: 'Sesto',
          },
        })

        const destinationAmount = response.data.destinationAmount

        if (typeof destinationAmount === 'number' && Number.isFinite(destinationAmount)) {
          this.destinationAmount = destinationAmount.toFixed(2)
        } else {
          this.destinationAmount = ''
        }

        this.usedRate = response.data.exchangeRate
      } catch {
        this.error = 'No pudimos calcular la operación. Inténtalo nuevamente.'
      } finally {
        this.isCalculating = false
      }
    },
  },
})

