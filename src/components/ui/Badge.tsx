interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'positive' | 'negative' | 'accent'
}

const STYLES: Record<string, React.CSSProperties> = {
  default:  { background: '#1f2937', color: '#9ca3af' },
  positive: { background: 'rgba(16,185,129,0.15)', color: '#10b981' },
  negative: { background: 'rgba(239,68,68,0.15)', color: '#ef4444' },
  accent:   { background: 'rgba(59,130,246,0.15)', color: '#3b82f6' },
}

export function Badge({ children, variant = 'default' }: BadgeProps) {
  return (
    <span style={{ ...STYLES[variant], borderRadius: 4, padding: '2px 8px', fontSize: 12, fontWeight: 600, display: 'inline-block' }}>
      {children}
    </span>
  )
}
