import { BarChart2 } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { SearchBar } from '../ui/SearchBar'

const links = [
  { to: '/',       label: 'Overview' },
  { to: '/stocks', label: 'Stocks'   },
  { to: '/search', label: 'Search'   },
]

export function Navbar() {
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(10,14,26,0.95)', backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', gap: 20,
      padding: '0 24px', height: 56,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
        <BarChart2 size={20} style={{ color: 'var(--accent)' }} />
        <span style={{ fontSize: 15, fontWeight: 800, color: 'var(--text)', letterSpacing: '-0.02em' }}>
          US Stock News
        </span>
      </div>

      <nav style={{ display: 'flex', gap: 4 }}>
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            style={({ isActive }) => ({
              textDecoration: 'none', padding: '5px 12px', borderRadius: 8,
              fontSize: 13, fontWeight: 600,
              color: isActive ? 'var(--accent)' : 'var(--muted)',
              background: isActive ? 'rgba(59,130,246,0.1)' : 'transparent',
              transition: 'color .15s, background .15s',
            })}
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <div style={{ marginLeft: 'auto', width: 280 }}>
        <SearchBar />
      </div>
    </header>
  )
}
