interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'positive' | 'negative' | 'accent'
}

export function Badge({ children, variant = 'default' }: BadgeProps) {
  const colors: Record<string, string> = {
    default:  'background:#1f2937;color:#9ca3af',
    positive: 'background:rgba(16,185,129,0.15);color:#10b981',
    negative: 'background:rgba(239,68,68,0.15);color:#ef4444',
    accent:   'background:rgba(59,130,246,0.15);color:#3b82f6',
  }
  return (
    <span
      style={{ ...Object.fromEntries(colors[variant].split(';').map(p => p.split(':'))), borderRadius: '4px', padding: '2px 8px', fontSize: '12px', fontWeight: 600, display: 'inline-block' }}
    >
      {children}
    </span>
  )
}
