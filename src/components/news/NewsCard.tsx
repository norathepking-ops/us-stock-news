import type { NewsItem } from '../../types'

function timeAgo(ts: number) {
  const diff = Math.floor((Date.now() / 1000 - ts))
  if (diff < 60) return `${diff}s ago`
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  return `${Math.floor(diff / 86400)}d ago`
}

interface NewsCardProps {
  item: NewsItem
  compact?: boolean
}

export function NewsCard({ item, compact }: NewsCardProps) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{ textDecoration: 'none', display: 'block' }}
    >
      <div
        style={{
          display: 'flex', gap: 14,
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 12, padding: compact ? '12px' : '14px',
          cursor: 'pointer', transition: 'border-color .15s, background .15s',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--accent)'
          ;(e.currentTarget as HTMLDivElement).style.background = 'var(--bg-card-hover)'
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)'
          ;(e.currentTarget as HTMLDivElement).style.background = 'var(--bg-card)'
        }}
      >
        {item.image && !compact && (
          <img
            src={item.image}
            alt=""
            onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
            style={{
              width: 90, height: 68, objectFit: 'cover',
              borderRadius: 8, flexShrink: 0, background: 'var(--border)',
            }}
          />
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: compact ? 13 : 14, fontWeight: 600, color: 'var(--text)', lineHeight: 1.45 }} className="line-clamp-2">
            {item.headline}
          </div>
          {!compact && item.summary && (
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4, lineHeight: 1.5 }} className="line-clamp-2">
              {item.summary}
            </div>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
            <span style={{
              fontSize: 11, fontWeight: 600, color: 'var(--accent)',
              background: 'rgba(59,130,246,0.1)', padding: '2px 7px', borderRadius: 4,
            }}>
              {item.source}
            </span>
            <span style={{ fontSize: 11, color: 'var(--muted)' }}>
              {timeAgo(item.datetime)}
            </span>
            {item.related && item.related !== '' && (
              <span style={{
                fontSize: 11, fontWeight: 700, color: 'var(--text)',
                background: 'var(--border)', padding: '2px 7px', borderRadius: 4,
              }}>
                {item.related.split(',')[0]}
              </span>
            )}
          </div>
        </div>
      </div>
    </a>
  )
}
