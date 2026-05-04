import { useQuery } from '@tanstack/react-query'
import { fetchQuote, fetchMultipleQuotes } from '../services/finnhub'

export function useStockQuote(symbol: string, enabled = true) {
  return useQuery({
    queryKey: ['quote', symbol],
    queryFn: () => fetchQuote(symbol),
    enabled: enabled && !!symbol,
    refetchInterval: 60 * 1000,
    staleTime: 50 * 1000,
  })
}

export function useMultipleQuotes(symbols: string[]) {
  return useQuery({
    queryKey: ['quotes', symbols.join(',')],
    queryFn: () => fetchMultipleQuotes(symbols),
    enabled: symbols.length > 0,
    refetchInterval: 60 * 1000,
    staleTime: 50 * 1000,
  })
}
