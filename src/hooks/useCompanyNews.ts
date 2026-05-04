import { useQuery } from '@tanstack/react-query'
import { fetchCompanyNews } from '../services/finnhub'

export function useCompanyNews(symbol: string, enabled = true) {
  return useQuery({
    queryKey: ['company-news', symbol],
    queryFn: () => fetchCompanyNews(symbol),
    enabled: enabled && !!symbol,
    refetchInterval: 10 * 60 * 1000,
    staleTime: 8 * 60 * 1000,
  })
}
