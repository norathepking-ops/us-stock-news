import { Search, X } from 'lucide-react'
import { useState, useRef } from 'react'
import { STOCKS } from '../../constants/stocks'
import { useNavigate } from 'react-router-dom'

interface SearchBarProps {
  placeholder?: string
  onSearch?: (symbol: string) => void
  standalone?: boolean
}

export function SearchBar({ placeholder = 'Search ticker... (AAPL, TSLA)', onSearch, standalone }: SearchBarProps) {
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(false)
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)

  const suggestions = value.length >= 1
    ? STOCKS.filter(s =>
        s.symbol.startsWith(value.toUpperCase()) ||
        s.name.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 6)
    : []

  function submit(symbol: string) {
    setValue('')
    setFocused(false)
    if (onSearch) onSearch(symbol)
    else navigate(`/stocks/${symbol}`)
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && value.trim()) {
      submit(value.trim().toUpperCase())
    }
  }

  return (
    <div style={{ position: 'relative', width: standalone ? '100%' : undefined }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: 'var(--bg-card)', border: `1px solid ${focused ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: 10, padding: '8px 14px', transition: 'border-color .2s',
      }}>
        <Search size={16} style={{ color: 'var(--muted)', flexShrink: 0 }} />
        <input
          ref={inputRef}
          value={value}
          onChange={e => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          onKeyDown={handleKey}
          placeholder={placeholder}
          style={{
            background: 'transparent', border: 'none', outline: 'none',
            color: 'var(--text)', fontSize: 14, width: '100%',
          }}
        />
        {value && (
          <button onClick={() => setValue('')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
            <X size={14} style={{ color: 'var(--muted)' }} />
          </button>
        )}
      </div>

      {focused && suggestions.length > 0 && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 50,
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: 10, marginTop: 4, overflow: 'hidden',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        }}>
          {suggestions.map(s => (
            <button
              key={s.symbol}
              onMouseDown={() => submit(s.symbol)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 14px', background: 'none', border: 'none',
                cursor: 'pointer', textAlign: 'left',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-card-hover)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'none')}
            >
              <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--accent)', width: 60 }}>{s.symbol}</span>
              <span style={{ fontSize: 13, color: 'var(--muted)' }}>{s.name}</span>
              <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--border)', background: '#1f2937', padding: '2px 6px', borderRadius: 4 }}>{s.sector}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
