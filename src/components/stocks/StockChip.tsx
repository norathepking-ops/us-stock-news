import { TrendingUp, TrendingDown } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { Stock } from '../../types'
import type { StockQuote } from '../../types'

interface StockChipProps {
  stock: Stock
  quote?: StockQuote
}

export function StockChip({ stock, quote }: StockChipProps) {
  const navigate = useNavigate()
  const up = (quote?.dp ?? 0) >= 0
  const hasQuote = quote && quote.c > 0

  return (
    <button
      onClick={() => navigate(`/stocks/${stock.symbol}`)}
      style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: 12, padding: '12px 14px', cursor: 'pointer',
        textAlign: 'left', transition: 'border-color .15s, background .15s',
        display: 'flex', flexDirection: 'column', gap: 4, width: '100%',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--accent)'
        ;(e.currentTarget as HTMLButtonElement).style.background = 'var(--bg-card-hover)'
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)'
        ;(e.currentTarget as HTMLButtonElement).style.background = 'var(--bg-card)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 15, fontWeight: 800, color: 'var(--accent)', letterSpacing: '0.02em' }}>
          {stock.symbol}
        </span>
        {hasQuote && (
          <span style={{
            display: 'flex', alignItems: 'center', gap: 3,
            fontSize: 12, fontWeight: 700,
            color: up ? 'var(--positive)' : 'var(--negative)',
          }}>
            {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {up ? '+' : ''}{quote.dp.toFixed(2)}%
          </span>
        )}
      </div>
      <div style={{ fontSize: 11, color: 'var(--muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        {stock.name}
      </div>
      {hasQuote && (
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
          ${quote.c.toFixed(2)}
        </div>
      )}
    </button>
  )
}
