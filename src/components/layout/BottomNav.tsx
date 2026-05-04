import { Home, BarChart2, Search } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/',        icon: Home,      label: 'Overview' },
  { to: '/stocks',  icon: BarChart2, label: 'Stocks'   },
  { to: '/search',  icon: Search,    label: 'Search'   },
]

export function BottomNav() {
  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(10,14,26,0.95)', backdropFilter: 'blur(12px)',
      borderTop: '1px solid var(--border)',
      display: 'flex', justifyContent: 'space-around', alignItems: 'center',
      height: 60, paddingBottom: 'env(safe-area-inset-bottom)',
    }}>
      {tabs.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          style={({ isActive }) => ({
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            textDecoration: 'none', color: isActive ? 'var(--accent)' : 'var(--muted)',
            fontSize: 10, fontWeight: 600, padding: '6px 20px',
            transition: 'color .15s',
          })}
        >
          <Icon size={20} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
