export interface NewsItem {
  id: number
  category: string
  datetime: number
  headline: string
  image: string
  related: string
  source: string
  summary: string
  url: string
}

export interface StockQuote {
  c: number   // current price
  d: number   // change
  dp: number  // percent change
  h: number   // high
  l: number   // low
  o: number   // open
  pc: number  // previous close
  t: number   // timestamp
}

export interface Stock {
  symbol: string
  name: string
  sector: string
}

export interface StockWithQuote extends Stock {
  quote?: StockQuote
}

export type MarketState = 'PRE' | 'PREPRE' | 'REGULAR' | 'POST' | 'POSTPOST' | 'CLOSED'

export interface ExtendedHoursQuote {
  symbol: string
  marketState: MarketState
  preMarketPrice?: number
  preMarketChange?: number
  preMarketChangePercent?: number
  preMarketTime?: number
  postMarketPrice?: number
  postMarketChange?: number
  postMarketChangePercent?: number
  postMarketTime?: number
}
