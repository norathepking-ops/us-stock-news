import axios from 'axios'
import type { NewsItem, StockQuote } from '../types'

const API_KEY = import.meta.env.VITE_FINNHUB_API_KEY as string
const BASE = 'https://finnhub.io/api/v1'

const client = axios.create({ baseURL: BASE })

function dateStr(d: Date) {
  return d.toISOString().split('T')[0]
}

export function hasApiKey() {
  return !!API_KEY && API_KEY !== 'your_api_key_here'
}

export async function fetchMarketNews(count = 50): Promise<NewsItem[]> {
  const { data } = await client.get<NewsItem[]>('/news', {
    params: { category: 'general', minId: 0, token: API_KEY },
  })
  return data.slice(0, count)
}

export async function fetchCompanyNews(symbol: string, days = 7): Promise<NewsItem[]> {
  const to = new Date()
  const from = new Date(Date.now() - days * 86400 * 1000)
  const { data } = await client.get<NewsItem[]>('/company-news', {
    params: { symbol, from: dateStr(from), to: dateStr(to), token: API_KEY },
  })
  return data.slice(0, 50)
}

export async function fetchQuote(symbol: string): Promise<StockQuote> {
  const { data } = await client.get<StockQuote>('/quote', {
    params: { symbol, token: API_KEY },
  })
  return data
}

export async function fetchMultipleQuotes(symbols: string[]): Promise<Record<string, StockQuote>> {
  const results = await Promise.allSettled(symbols.map(s => fetchQuote(s).then(q => [s, q] as const)))
  return Object.fromEntries(
    results
      .filter((r): r is PromiseFulfilledResult<readonly [string, StockQuote]> => r.status === 'fulfilled')
      .map(r => r.value)
  )
}
