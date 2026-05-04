import type { Stock } from '../types'

export const STOCKS: Stock[] = [
  // Mega Tech
  { symbol: 'AAPL',  name: 'Apple',            sector: 'Mega Tech' },
  { symbol: 'MSFT',  name: 'Microsoft',         sector: 'Mega Tech' },
  { symbol: 'GOOGL', name: 'Alphabet',          sector: 'Mega Tech' },
  { symbol: 'AMZN',  name: 'Amazon',            sector: 'Mega Tech' },
  { symbol: 'META',  name: 'Meta',              sector: 'Mega Tech' },
  { symbol: 'NVDA',  name: 'NVIDIA',            sector: 'Mega Tech' },
  { symbol: 'NFLX',  name: 'Netflix',           sector: 'Mega Tech' },
  // Growth / AI
  { symbol: 'TSLA',  name: 'Tesla',             sector: 'Growth & EV' },
  { symbol: 'AMD',   name: 'AMD',               sector: 'Growth & EV' },
  { symbol: 'CRM',   name: 'Salesforce',        sector: 'Growth & EV' },
  { symbol: 'ORCL',  name: 'Oracle',            sector: 'Growth & EV' },
  { symbol: 'INTC',  name: 'Intel',             sector: 'Growth & EV' },
  // Finance
  { symbol: 'JPM',   name: 'JPMorgan',          sector: 'Finance' },
  { symbol: 'BAC',   name: 'Bank of America',   sector: 'Finance' },
  { symbol: 'GS',    name: 'Goldman Sachs',     sector: 'Finance' },
  { symbol: 'MS',    name: 'Morgan Stanley',    sector: 'Finance' },
  { symbol: 'BRK.B', name: 'Berkshire',         sector: 'Finance' },
  // ETF / Index
  { symbol: 'SPY',   name: 'S&P 500 ETF',       sector: 'ETF / Index' },
  { symbol: 'QQQ',   name: 'Nasdaq 100 ETF',    sector: 'ETF / Index' },
  { symbol: 'DIA',   name: 'Dow Jones ETF',     sector: 'ETF / Index' },
  { symbol: 'IWM',   name: 'Russell 2000 ETF',  sector: 'ETF / Index' },
  // Consumer
  { symbol: 'WMT',   name: 'Walmart',           sector: 'Consumer' },
  { symbol: 'TGT',   name: 'Target',            sector: 'Consumer' },
  { symbol: 'COST',  name: 'Costco',            sector: 'Consumer' },
  // Healthcare
  { symbol: 'JNJ',   name: 'Johnson & Johnson', sector: 'Healthcare' },
  { symbol: 'PFE',   name: 'Pfizer',            sector: 'Healthcare' },
  { symbol: 'UNH',   name: 'UnitedHealth',      sector: 'Healthcare' },
  // Energy
  { symbol: 'XOM',   name: 'ExxonMobil',        sector: 'Energy' },
  { symbol: 'CVX',   name: 'Chevron',           sector: 'Energy' },
  // Payments
  { symbol: 'V',     name: 'Visa',              sector: 'Payments' },
  { symbol: 'MA',    name: 'Mastercard',        sector: 'Payments' },
]

export const SECTORS = [...new Set(STOCKS.map(s => s.sector))]

export const MARKET_INDICES = ['SPY', 'QQQ', 'DIA']

export const STOCK_MAP = Object.fromEntries(STOCKS.map(s => [s.symbol, s]))
