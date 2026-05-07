import { useMarketNews } from '../hooks/useMarketNews'
import { NewsFeed } from '../components/news/NewsFeed'
import { MarketBanner } from '../components/market/MarketBanner'
import { hasApiKey } from '../services/finnhub'
import { KeyRound } from 'lucide-react'

function ApiKeyWarning() {
  return (
    <div style={{
      background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.3)',
      borderRadius: 12, padding: 20, marginBottom: 20,
      display: 'flex', gap: 14, alignItems: 'flex-start',
    }}>
      <KeyRound size={20} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
      <div>
        <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>
          Finnhub API Key Required
        </div>
        <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>
          1. Go to{' '}
          <a href="https://finnhub.io" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
            finnhub.io
          </a>{' '}
          → click <strong style={{ color: 'var(--text)' }}>Get free API key</strong> (free, no credit card required)<br />
          2. Copy your API key<br />
          3. Open the <code style={{ background: 'var(--border)', padding: '1px 5px', borderRadius: 4, fontSize: 12 }}>.env</code> file and add:
          <pre style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: 8, padding: '10px 14px', fontSize: 12,
            margin: '8px 0 0', color: 'var(--positive)',
          }}>
{`VITE_FINNHUB_API_KEY=your_api_key_here`}
          </pre>
          4. Restart the dev server: <code style={{ background: 'var(--border)', padding: '1px 5px', borderRadius: 4, fontSize: 12 }}>npm run dev</code>
        </div>
      </div>
    </div>
  )
}

export function Overview() {
  const { data, isLoading, isFetching, error, refetch } = useMarketNews()

  return (
    <div>
      <div style={{ marginBottom: 4 }}>
        <h1 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: 'var(--text)' }}>
          US Market Overview
        </h1>
        <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--muted)' }}>
          Real-time news from US stock markets · Auto-refreshes every 5 min
        </p>
      </div>

      <MarketBanner />

      {!hasApiKey() && <ApiKeyWarning />}

      <NewsFeed
        news={data}
        isLoading={isLoading}
        isFetching={isFetching}
        error={error}
        onRefresh={refetch}
        title="Latest Market News"
      />
    </div>
  )
}
