import { TrendingUp, TrendingDown } from 'lucide-react'
import { useMultipleQuotes } from '../../hooks/useStockQuote'
import { MARKET_INDICES } from '../../constants/stocks'

const INDEX_NAMES: Record<string, string> = {
  SPY: 'S&P 500',
  QQQ: 'NASDAQ 100',
  DIA: 'Dow Jones',
}

export function MarketBanner() {
  const { data: quotes } = useMultipleQuotes(MARKET_INDICES)

  return (
    <div style={{
      display: 'flex', gap: 8, overflowX: 'auto', padding: '12px 0',
      scrollbarWidth: 'none',
    }}>
      {MARKET_INDICES.map(sym => {
        const q = quotes?.[sym]
        const up = (q?.dp ?? 0) >= 0
        return (
          <div
            key={sym}
            style={{
              flexShrink: 0, background: 'var(--bg-card)',
              border: `1px solid ${up ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'}`,
              borderRadius: 10, padding: '10px 16px',
              display: 'flex', alignItems: 'center', gap: 10, minWidth: 160,
            }}
          >
            <div>
              <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, letterSpacing: '0.05em' }}>
                {INDEX_NAMES[sym]}
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2, color: 'var(--text)' }}>
                {q ? `$${q.c.toFixed(2)}` : '—'}
              </div>
            </div>
            {q && (
              <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4 }}>
                {up
                  ? <TrendingUp size={14} style={{ color: 'var(--positive)' }} />
                  : <TrendingDown size={14} style={{ color: 'var(--negative)' }} />
                }
                <span style={{ fontSize: 13, fontWeight: 700, color: up ? 'var(--positive)' : 'var(--negative)' }}>
                  {up ? '+' : ''}{q.dp.toFixed(2)}%
                </span>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
