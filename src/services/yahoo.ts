import type { ExtendedHoursQuote, MarketState } from '../types'

const BASE = '/api/yahoo'

interface RawYahooQuote {
  symbol: string
  marketState?: string
  preMarketPrice?: number
  preMarketChange?: number
  preMarketChangePercent?: number
  preMarketTime?: number
  postMarketPrice?: number
  postMarketChange?: number
  postMarketChangePercent?: number
  postMarketTime?: number
}

interface YahooQuoteResponse {
  quoteResponse?: { result?: RawYahooQuote[] }
}

const FIELDS = [
  'symbol', 'marketState',
  'preMarketPrice', 'preMarketChange', 'preMarketChangePercent', 'preMarketTime',
  'postMarketPrice', 'postMarketChange', 'postMarketChangePercent', 'postMarketTime',
].join(',')

export async function fetchExtendedHoursQuotes(
  symbols: string[]
): Promise<Record<string, ExtendedHoursQuote>> {
  if (symbols.length === 0) return {}
  try {
    const url = `${BASE}/v7/finance/quote?symbols=${encodeURIComponent(symbols.join(','))}&fields=${FIELDS}`
    const res = await fetch(url)
    if (!res.ok) return {}
    const json = (await res.json()) as YahooQuoteResponse
    const out: Record<string, ExtendedHoursQuote> = {}
    for (const q of json?.quoteResponse?.result ?? []) {
      out[q.symbol] = {
        symbol: q.symbol,
        marketState: (q.marketState as MarketState) ?? 'CLOSED',
        preMarketPrice: q.preMarketPrice,
        preMarketChange: q.preMarketChange,
        preMarketChangePercent: q.preMarketChangePercent,
        preMarketTime: q.preMarketTime,
        postMarketPrice: q.postMarketPrice,
        postMarketChange: q.postMarketChange,
        postMarketChangePercent: q.postMarketChangePercent,
        postMarketTime: q.postMarketTime,
      }
    }
    return out
  } catch {
    return {}
  }
}
