import { RefreshCw } from 'lucide-react'
import type { NewsItem } from '../../types'
import { NewsCard } from './NewsCard'
import { Spinner } from '../ui/Spinner'

interface NewsFeedProps {
  news: NewsItem[] | undefined
  isLoading: boolean
  isFetching: boolean
  error: Error | null
  onRefresh?: () => void
  compact?: boolean
  title?: string
}

export function NewsFeed({ news, isLoading, isFetching, error, onRefresh, compact, title }: NewsFeedProps) {
  return (
    <div>
      {title && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>{title}</h2>
            {isFetching && !isLoading && (
              <span className="pulse-dot" style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--positive)', display: 'inline-block' }} />
            )}
          </div>
          {onRefresh && (
            <button
              onClick={onRefresh}
              style={{ background: 'none', border: '1px solid var(--border)', borderRadius: 8, padding: '5px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}
            >
              <RefreshCw size={13} style={{ color: 'var(--muted)' }} />
              <span style={{ fontSize: 12, color: 'var(--muted)' }}>Refresh</span>
            </button>
          )}
        </div>
      )}

      {isLoading && (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}>
          <Spinner size={32} />
        </div>
      )}

      {error && (
        <div style={{
          background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.3)',
          borderRadius: 10, padding: 16, color: '#ef4444', fontSize: 14,
        }}>
          {(error as Error).message?.includes('401') || (error as Error).message?.includes('403')
            ? 'Invalid API key. Please check your VITE_FINNHUB_API_KEY in the .env file.'
            : `Error loading news: ${(error as Error).message}`}
        </div>
      )}

      {!isLoading && !error && news?.length === 0 && (
        <div style={{ color: 'var(--muted)', fontSize: 14, padding: 20, textAlign: 'center' }}>
          No news found.
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {news?.map(item => (
          <NewsCard key={`${item.id}-${item.datetime}`} item={item} compact={compact} />
        ))}
      </div>
    </div>
  )
}
