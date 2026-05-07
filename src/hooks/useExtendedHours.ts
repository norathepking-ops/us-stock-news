import { useQuery } from '@tanstack/react-query'
import { fetchExtendedHoursQuotes } from '../services/yahoo'
import type { ExtendedHoursQuote } from '../types'

export function useExtendedHours(symbol: string, enabled = true) {
  return useQuery({
    queryKey: ['extHours', symbol],
    queryFn: () =>
      fetchExtendedHoursQuotes([symbol]).then(
        r => (r[symbol] as ExtendedHoursQuote | undefined) ?? null
      ),
    enabled: enabled && !!symbol,
    refetchInterval: 60 * 1000,
    staleTime: 50 * 1000,
  })
}

export function useMultipleExtendedHours(symbols: string[]) {
  return useQuery({
    queryKey: ['extHours', symbols.join(',')],
    queryFn: () => fetchExtendedHoursQuotes(symbols),
    enabled: symbols.length > 0,
    refetchInterval: 60 * 1000,
    staleTime: 50 * 1000,
  })
}
