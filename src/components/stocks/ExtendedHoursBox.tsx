import { Moon, Sunrise } from 'lucide-react'
import type { ExtendedHoursQuote } from '../../types'

function fmtTime(unix?: number) {
  if (!unix) return null
  return (
    new Date(unix * 1000).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      timeZone: 'America/New_York',
    }) + ' ET'
  )
}

interface Props {
  data: ExtendedHoursQuote
}

export function ExtendedHoursBox({ data }: Props) {
  const inPre =
    (data.marketState === 'PRE' || data.marketState === 'PREPRE') &&
    data.preMarketPrice != null
  const inPost =
    (data.marketState === 'POST' || data.marketState === 'POSTPOST') &&
    data.postMarketPrice != null

  if (!inPre && !inPost) return null

  const price = inPre ? data.preMarketPrice! : data.postMarketPrice!
  const change = inPre ? (data.preMarketChange ?? 0) : (data.postMarketChange ?? 0)
  const pct = inPre ? (data.preMarketChangePercent ?? 0) : (data.postMarketChangePercent ?? 0)
  const timestamp = fmtTime(inPre ? data.preMarketTime : data.postMarketTime)
  const up = change >= 0
  const label = inPre ? 'Pre-Market' : 'After Hours'
  const Icon = inPre ? Sunrise : Moon

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: `1px solid ${up ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)'}`,
      borderRadius: 12,
      padding: '12px 16px',
      marginTop: 10,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 8,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
        <Icon size={14} style={{ color: 'var(--muted)' }} />
        <span style={{
          fontSize: 11, fontWeight: 700, color: 'var(--muted)',
          textTransform: 'uppercase', letterSpacing: '0.08em',
        }}>
          {label}
        </span>
        {timestamp && (
          <span style={{ fontSize: 11, color: 'var(--muted)', opacity: 0.6 }}>
            · {timestamp}
          </span>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--text)' }}>
          ${price.toFixed(2)}
        </span>
        <span style={{
          fontSize: 13, fontWeight: 700,
          color: up ? 'var(--positive)' : 'var(--negative)',
        }}>
          {up ? '+' : ''}{change.toFixed(2)}&nbsp;
          ({up ? '+' : ''}{pct.toFixed(2)}%)
        </span>
      </div>
    </div>
  )
}
