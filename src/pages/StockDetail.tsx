import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, TrendingUp, TrendingDown, ExternalLink } from 'lucide-react'
import { useCompanyNews } from '../hooks/useCompanyNews'
import { useStockQuote } from '../hooks/useStockQuote'
import { useExtendedHours } from '../hooks/useExtendedHours'
import { NewsFeed } from '../components/news/NewsFeed'
import { ExtendedHoursBox } from '../components/stocks/ExtendedHoursBox'
import { STOCK_MAP } from '../constants/stocks'

export function StockDetail() {
  const { symbol = '' } = useParams<{ symbol: string }>()
  const navigate = useNavigate()
  const { data: quote } = useStockQuote(symbol)
  const { data: extHours } = useExtendedHours(symbol)
  const { data: news, isLoading, isFetching, error, refetch } = useCompanyNews(symbol)

  const stock = STOCK_MAP[symbol]
  const up = (quote?.dp ?? 0) >= 0

  return (
    <div>
      <button
        onClick={() => navigate(-1)}
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 6,
          color: 'var(--muted)', fontSize: 13, padding: '0 0 16px',
        }}
      >
        <ArrowLeft size={16} />
        Back
      </button>

      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: 14, padding: 20, marginBottom: 20,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 22, fontWeight: 900, color: 'var(--accent)' }}>{symbol}</span>
            {stock && <span style={{ fontSize: 14, color: 'var(--muted)' }}>{stock.name}</span>}
          </div>
          {quote && quote.c > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
              <span style={{ fontSize: 26, fontWeight: 700, color: 'var(--text)' }}>
                ${quote.c.toFixed(2)}
              </span>
              <span style={{
                display: 'flex', alignItems: 'center', gap: 4,
                fontSize: 15, fontWeight: 700,
                color: up ? 'var(--positive)' : 'var(--negative)',
              }}>
                {up ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                {up ? '+' : ''}{quote.d.toFixed(2)} ({up ? '+' : ''}{quote.dp.toFixed(2)}%)
              </span>
            </div>
          )}
        </div>

        {extHours && (extHours.marketState === 'PRE' || extHours.marketState === 'PREPRE' || extHours.marketState === 'POST' || extHours.marketState === 'POSTPOST') && (
          <div style={{ width: '100%' }}>
            <ExtendedHoursBox data={extHours} />
          </div>
        )}

        <div style={{ display: 'flex', gap: 8 }}>
          <a
            href={`https://finance.yahoo.com/quote/${symbol}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', gap: 5,
              background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)',
              borderRadius: 8, padding: '7px 12px', textDecoration: 'none',
              fontSize: 12, fontWeight: 600, color: 'var(--accent)',
            }}
          >
            <ExternalLink size={12} />
            Yahoo Finance
          </a>
          <a
            href={`https://finnhub.io/quote/${symbol}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', gap: 5,
              background: 'var(--border)', border: '1px solid var(--border)',
              borderRadius: 8, padding: '7px 12px', textDecoration: 'none',
              fontSize: 12, fontWeight: 600, color: 'var(--muted)',
            }}
          >
            <ExternalLink size={12} />
            Finnhub
          </a>
        </div>
      </div>

      <NewsFeed
        news={news}
        isLoading={isLoading}
        isFetching={isFetching}
        error={error}
        onRefresh={refetch}
        title={`${symbol} News`}
      />
    </div>
  )
}
