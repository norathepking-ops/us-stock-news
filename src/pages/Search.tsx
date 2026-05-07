import { useState } from 'react'
import { SearchBar } from '../components/ui/SearchBar'
import { useCompanyNews } from '../hooks/useCompanyNews'
import { useStockQuote } from '../hooks/useStockQuote'
import { NewsFeed } from '../components/news/NewsFeed'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { STOCK_MAP } from '../constants/stocks'

export function Search() {
  const [query, setQuery] = useState('')

  const { data: quote } = useStockQuote(query, !!query)
  const { data: news, isLoading, isFetching, error, refetch } = useCompanyNews(query, !!query)

  const stock = STOCK_MAP[query]
  const up = (quote?.dp ?? 0) >= 0

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ margin: '0 0 4px', fontSize: 20, fontWeight: 800, color: 'var(--text)' }}>
          Search Stock News
        </h1>
        <p style={{ margin: '0 0 14px', fontSize: 13, color: 'var(--muted)' }}>
          Enter any ticker symbol, e.g. AAPL, TSLA, NVDA
        </p>
        <SearchBar
          standalone
          placeholder="Search ticker... (AAPL, TSLA, NVDA)"
          onSearch={sym => setQuery(sym)}
        />
      </div>

      {query && quote && quote.c > 0 && (
        <div style={{
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: 12, padding: '14px 18px', marginBottom: 16,
          display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap',
        }}>
          <span style={{ fontSize: 18, fontWeight: 900, color: 'var(--accent)' }}>{query}</span>
          {stock && <span style={{ fontSize: 13, color: 'var(--muted)' }}>{stock.name}</span>}
          <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--text)', marginLeft: 'auto' }}>
            ${quote.c.toFixed(2)}
          </span>
          <span style={{
            display: 'flex', alignItems: 'center', gap: 4,
            fontSize: 14, fontWeight: 700, color: up ? 'var(--positive)' : 'var(--negative)',
          }}>
            {up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {up ? '+' : ''}{quote.dp.toFixed(2)}%
          </span>
        </div>
      )}

      {query ? (
        <NewsFeed
          news={news}
          isLoading={isLoading}
          isFetching={isFetching}
          error={error}
          onRefresh={refetch}
          title={`${query} News`}
        />
      ) : (
        <div style={{
          textAlign: 'center', padding: '60px 20px', color: 'var(--muted)',
        }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>Search for any stock</div>
          <div style={{ fontSize: 13 }}>Enter a ticker symbol — e.g. AAPL, TSLA, NVDA, SPY</div>
        </div>
      )}
    </div>
  )
}
