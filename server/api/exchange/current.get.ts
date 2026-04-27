type UnknownRecord = Record<string, unknown>

const asNumber = (value: unknown): number | null => {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string') {
    const parsed = Number(value)
    if (Number.isFinite(parsed)) return parsed
  }
  return null
}

const readRate = (payload: UnknownRecord, keys: string[]): number | null => {
  for (const key of keys) {
    const direct = asNumber(payload[key])
    if (direct !== null) return direct
  }
  return null
}

export default defineEventHandler(async () => {
  const base = process.env.URL_KAMBISTA ?? 'https://api.kambista.com/v1/exchange/'
  const url = base.endsWith('/') ? `${base}kambista/current` : `${base}/kambista/current`

  const raw = await $fetch(url)

  const root = (raw ?? {}) as UnknownRecord
  const data = (root.data ?? root) as UnknownRecord

  const buyRate =
    readRate(data, ['buy', 'buyRate', 'purchase', 'purchaseRate', 'compra']) ??
    readRate((data.exchangeRate ?? data.exchange_rate ?? {}) as UnknownRecord, [
      'buy',
      'purchase',
      'compra',
    ])

  const sellRate =
    readRate(data, ['sell', 'sellRate', 'sale', 'saleRate', 'venta']) ??
    readRate((data.exchangeRate ?? data.exchange_rate ?? {}) as UnknownRecord, [
      'sell',
      'sale',
      'venta',
    ])

  return {
    success: true,
    data: {
      buyRate,
      sellRate,
      raw: data,
    },
  }
})

