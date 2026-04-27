import { getQuery } from 'h3'

type UnknownRecord = Record<string, unknown>

const asNumber = (value: unknown): number | null => {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string') {
    const parsed = Number(value)
    if (Number.isFinite(parsed)) return parsed
  }
  return null
}

export default defineEventHandler(async (event) => {
  const query = getQuery(event)

  const base = process.env.URL_KAMBISTA ?? 'https://api.kambista.com/v1/exchange/'
  const url = base.endsWith('/') ? `${base}calculates` : `${base}/calculates`

  const raw = await $fetch(url, { query })

  const root = (raw ?? {}) as UnknownRecord
  const data = (root.data ?? root) as UnknownRecord

  const destinationAmount =
    asNumber(data.destinationAmount ?? (data.destination_amount as unknown)) ??
    asNumber(data.amountDestination ?? (data.amount_destination as unknown))

  const originAmount =
    asNumber(data.originAmount ?? (data.origin_amount as unknown)) ??
    asNumber(data.amountOrigin ?? (data.amount_origin as unknown))

  const exchangeRate =
    asNumber(data.exchangeRate ?? (data.exchange_rate as unknown)) ??
    asNumber((data.rate as unknown))

  return {
    success: true,
    data: {
      originAmount,
      destinationAmount,
      exchangeRate,
      raw: data,
    },
  }
})

