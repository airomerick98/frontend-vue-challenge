import { storeToRefs } from 'pinia'
import type { Currency } from '~/stores/useExchangeStore'

type CurrencyOption = {
  label: string
  value: Currency
}

const currencyOptions: CurrencyOption[] = [
  { label: 'Soles', value: 'PEN' },
  { label: 'Dólares', value: 'USD' },
]

export const useExchangeController = () => {
  const exchangeStore = useExchangeStore()

  const {
    tab,
    originCurrency,
    destinationCurrency,
    originAmount,
    destinationAmount,
    buyRate,
    sellRate,
    usedRate,
    isLoadingRates,
    isCalculating,
    error,
  } = storeToRefs(exchangeStore)

  const buyRateLabel = computed(() => (buyRate.value ? buyRate.value.toFixed(3) : '—'))
  const sellRateLabel = computed(() => (sellRate.value ? sellRate.value.toFixed(3) : '—'))

  const scheduleId = ref<number | null>(null)

  const scheduleCalculate = () => {
    if (!import.meta.client) return

    if (scheduleId.value) {
      globalThis.clearTimeout(scheduleId.value)
    }

    scheduleId.value = globalThis.setTimeout(() => {
      exchangeStore.calculate()
    }, 350) as unknown as number
  }

  const setOriginAmount = (value: string) => {
    exchangeStore.setOriginAmount(value)
    scheduleCalculate()
  }

  const setOriginCurrency = (value: Currency) => {
    exchangeStore.originCurrency = value
    if (exchangeStore.destinationCurrency === value) {
      exchangeStore.destinationCurrency = value === 'PEN' ? 'USD' : 'PEN'
    }
    scheduleCalculate()
  }

  const setDestinationCurrency = (value: Currency) => {
    exchangeStore.destinationCurrency = value
    if (exchangeStore.originCurrency === value) {
      exchangeStore.originCurrency = value === 'PEN' ? 'USD' : 'PEN'
    }
    scheduleCalculate()
  }

  const setTab = (value: 'buy' | 'sell') => {
    exchangeStore.setTab(value)
    scheduleCalculate()
  }

  const swapCurrencies = () => {
    exchangeStore.swapCurrencies()
    scheduleCalculate()
  }

  onMounted(() => {
    exchangeStore.fetchCurrentRates()
  })

  watch([originCurrency, destinationCurrency], () => {
    scheduleCalculate()
  })

  return {
    tab,
    originCurrency,
    destinationCurrency,
    originAmount,
    destinationAmount,
    buyRateLabel,
    sellRateLabel,
    usedRate,
    isLoadingRates,
    isCalculating,
    error,

    currencyOptions,
    setTab,
    setOriginAmount,
    setOriginCurrency,
    setDestinationCurrency,
    swapCurrencies,
    refreshRates: exchangeStore.fetchCurrentRates,
  }
}
