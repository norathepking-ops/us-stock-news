import { useQuery } from '@tanstack/react-query'
import { fetchMarketNews } from '../services/finnhub'

export function useMarketNews() {
  return useQuery({
    queryKey: ['market-news'],
    queryFn: () => fetchMarketNews(60),
    refetchInterval: 5 * 60 * 1000,
    staleTime: 4 * 60 * 1000,
  })
}
