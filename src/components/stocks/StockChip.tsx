import { TrendingUp, TrendingDown } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { Stock, StockQuote, ExtendedHoursQuote } from '../../types'

interface StockChipProps {
  stock: Stock
  quote?: StockQuote
  extHours?: ExtendedHoursQuote
}

export function StockChip({ stock, quote, extHours }: StockChipProps) {
  const navigate = useNavigate()

  const inPre = extHours?.marketState === 'PRE' || extHours?.marketState === 'PREPRE'
  const inPost = extHours?.marketState === 'POST' || extHours?.marketState === 'POSTPOST'
  const inExtended = inPre || inPost

  const displayPrice = inPre
    ? (extHours?.preMarketPrice ?? quote?.c)
    : inPost
    ? (extHours?.postMarketPrice ?? quote?.c)
    : quote?.c

  const displayChangePct = inPre
    ? (extHours?.preMarketChangePercent ?? quote?.dp)
    : inPost
    ? (extHours?.postMarketChangePercent ?? quote?.dp)
    : quote?.dp

  const hasPrice = displayPrice != null && displayPrice > 0
  const up = (displayChangePct ?? 0) >= 0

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
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, minWidth: 0 }}>
          <span style={{ fontSize: 15, fontWeight: 800, color: 'var(--accent)', letterSpacing: '0.02em', flexShrink: 0 }}>
            {stock.symbol}
          </span>
          {inExtended && (
            <span style={{
              fontSize: 9, fontWeight: 800, padding: '1px 5px', borderRadius: 4,
              background: inPre ? 'rgba(251,191,36,0.15)' : 'rgba(139,92,246,0.15)',
              color: inPre ? '#fbbf24' : '#8b5cf6',
              letterSpacing: '0.05em', flexShrink: 0,
            }}>
              {inPre ? 'PM' : 'AH'}
            </span>
          )}
        </div>
        {hasPrice && (
          <span style={{
            display: 'flex', alignItems: 'center', gap: 3,
            fontSize: 12, fontWeight: 700,
            color: up ? 'var(--positive)' : 'var(--negative)',
            flexShrink: 0,
          }}>
            {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {up ? '+' : ''}{(displayChangePct ?? 0).toFixed(2)}%
          </span>
        )}
      </div>
      <div style={{ fontSize: 11, color: 'var(--muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        {stock.name}
      </div>
      {hasPrice && (
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
          ${(displayPrice!).toFixed(2)}
        </div>
      )}
    </button>
  )
}
