import { TrendingUp, TrendingDown, Moon, Sunrise, Clock } from 'lucide-react'
import { useMultipleQuotes } from '../../hooks/useStockQuote'
import { useMultipleExtendedHours } from '../../hooks/useExtendedHours'
import { MARKET_INDICES } from '../../constants/stocks'
import type { MarketState } from '../../types'

const INDEX_NAMES: Record<string, string> = {
  SPY: 'S&P 500',
  QQQ: 'NASDAQ 100',
  DIA: 'Dow Jones',
}

function MarketStateChip({ state }: { state?: MarketState }) {
  if (!state || state === 'REGULAR') return null

  const cfg: Record<string, { label: string; color: string; bg: string; Icon: typeof Clock }> = {
    PRE:      { label: 'Pre-Market',  color: '#fbbf24', bg: 'rgba(251,191,36,0.12)',   Icon: Sunrise },
    PREPRE:   { label: 'Pre-Market',  color: '#fbbf24', bg: 'rgba(251,191,36,0.12)',   Icon: Sunrise },
    POST:     { label: 'After Hours', color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)',   Icon: Moon    },
    POSTPOST: { label: 'After Hours', color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)',   Icon: Moon    },
    CLOSED:   { label: 'Market Closed', color: 'var(--muted)', bg: 'var(--border)',    Icon: Clock   },
  }

  const c = cfg[state]
  if (!c) return null
  const { label, color, bg, Icon } = c

  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      background: bg, border: `1px solid ${color}33`,
      borderRadius: 8, padding: '5px 10px', flexShrink: 0,
    }}>
      <Icon size={13} style={{ color }} />
      <span style={{ fontSize: 11, fontWeight: 700, color, letterSpacing: '0.04em' }}>{label}</span>
    </div>
  )
}

export function MarketBanner() {
  const { data: quotes } = useMultipleQuotes(MARKET_INDICES)
  const { data: extHours } = useMultipleExtendedHours(MARKET_INDICES)

  const firstExt = extHours ? Object.values(extHours)[0] : undefined
  const marketState = firstExt?.marketState

  const inPre  = marketState === 'PRE'  || marketState === 'PREPRE'
  const inPost = marketState === 'POST' || marketState === 'POSTPOST'
  const inExtended = inPre || inPost

  return (
    <div style={{ marginBottom: 4 }}>
      {marketState && marketState !== 'REGULAR' && (
        <div style={{ marginBottom: 8 }}>
          <MarketStateChip state={marketState} />
        </div>
      )}

      <div style={{
        display: 'flex', gap: 8, overflowX: 'auto', padding: '4px 0 12px',
        scrollbarWidth: 'none',
      }}>
        {MARKET_INDICES.map(sym => {
          const q = quotes?.[sym]
          const ext = extHours?.[sym]

          const extPrice = inPre ? ext?.preMarketPrice : inPost ? ext?.postMarketPrice : undefined
          const extChangePct = inPre ? ext?.preMarketChangePercent : inPost ? ext?.postMarketChangePercent : undefined
          const extChange = inPre ? ext?.preMarketChange : inPost ? ext?.postMarketChange : undefined

          const displayPrice = inExtended ? (extPrice ?? q?.c) : q?.c
          const displayPct   = inExtended ? (extChangePct ?? q?.dp) : q?.dp
          const displayChange = inExtended ? (extChange ?? q?.d) : q?.d

          const up = (displayPct ?? 0) >= 0

          return (
            <div
              key={sym}
              style={{
                flexShrink: 0, background: 'var(--bg-card)',
                border: `1px solid ${up ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'}`,
                borderRadius: 10, padding: '10px 16px',
                display: 'flex', flexDirection: 'column', gap: 4, minWidth: 165,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, letterSpacing: '0.05em' }}>
                  {INDEX_NAMES[sym]}
                </div>
                {inExtended && (
                  <span style={{
                    fontSize: 9, fontWeight: 800, padding: '1px 5px', borderRadius: 4,
                    background: inPre ? 'rgba(251,191,36,0.15)' : 'rgba(139,92,246,0.15)',
                    color: inPre ? '#fbbf24' : '#8b5cf6',
                    letterSpacing: '0.05em',
                  }}>
                    {inPre ? 'PM' : 'AH'}
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>
                  {displayPrice ? `$${displayPrice.toFixed(2)}` : '—'}
                </div>
                {displayPct != null && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                    {up
                      ? <TrendingUp size={13} style={{ color: 'var(--positive)' }} />
                      : <TrendingDown size={13} style={{ color: 'var(--negative)' }} />
                    }
                    <span style={{ fontSize: 12, fontWeight: 700, color: up ? 'var(--positive)' : 'var(--negative)' }}>
                      {up ? '+' : ''}{displayPct.toFixed(2)}%
                    </span>
                  </div>
                )}
              </div>

              {inExtended && q?.c != null && q.c > 0 && (
                <div style={{ fontSize: 10, color: 'var(--muted)', opacity: 0.7 }}>
                  Close ${q.c.toFixed(2)}{' '}
                  {displayChange != null && (
                    <span style={{ color: up ? 'var(--positive)' : 'var(--negative)' }}>
                      ({up ? '+' : ''}{displayChange.toFixed(2)})
                    </span>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
