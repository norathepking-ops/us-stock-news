import { StockGrid } from '../components/stocks/StockGrid'
import { useMultipleQuotes } from '../hooks/useStockQuote'
import { useMultipleExtendedHours } from '../hooks/useExtendedHours'
import { STOCKS } from '../constants/stocks'
import { RefreshCw } from 'lucide-react'

export function Stocks() {
  const symbols = STOCKS.map(s => s.symbol)
  const { data: quotes, isFetching, refetch } = useMultipleQuotes(symbols)
  const { data: extHours } = useMultipleExtendedHours(symbols)

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: 'var(--text)' }}>
            Important Stocks
          </h1>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--muted)' }}>
            {STOCKS.length} stocks · Tap to view individual news
          </p>
        </div>
        <button
          onClick={() => refetch()}
          style={{
            background: 'none', border: '1px solid var(--border)',
            borderRadius: 8, padding: '6px 12px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 6,
          }}
        >
          <RefreshCw size={13} style={{ color: 'var(--muted)', animation: isFetching ? 'spin 1s linear infinite' : 'none' }} />
          <span style={{ fontSize: 12, color: 'var(--muted)' }}>Refresh</span>
        </button>
      </div>
      <StockGrid quotes={quotes} extHours={extHours} />
    </div>
  )
}
