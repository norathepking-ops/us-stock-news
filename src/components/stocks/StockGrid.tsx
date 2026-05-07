import { STOCKS, SECTORS } from '../../constants/stocks'
import { StockChip } from './StockChip'
import type { StockQuote, ExtendedHoursQuote } from '../../types'

interface StockGridProps {
  quotes?: Record<string, StockQuote>
  extHours?: Record<string, ExtendedHoursQuote>
}

export function StockGrid({ quotes, extHours }: StockGridProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {SECTORS.map(sector => {
        const stocks = STOCKS.filter(s => s.sector === sector)
        return (
          <div key={sector}>
            <div style={{
              fontSize: 11, fontWeight: 700, color: 'var(--muted)',
              letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10,
              paddingBottom: 6, borderBottom: '1px solid var(--border)',
            }}>
              {sector}
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
              gap: 8,
            }}>
              {stocks.map(s => (
                <StockChip key={s.symbol} stock={s} quote={quotes?.[s.symbol]} extHours={extHours?.[s.symbol]} />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
