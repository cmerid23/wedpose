import { Link, useLocation } from 'react-router-dom'

const NAV = [
  { to: '/', label: 'Home', icon: '⌂' },
  { to: '/favorites', label: 'Favorites', icon: '♡' },
  { to: '/search', label: 'Search', icon: '⌕' },
  { to: '/settings', label: 'Settings', icon: '⚙' },
]

export function Navbar() {
  const { pathname } = useLocation()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-charcoal-100 border-t border-gold/20 safe-area-pb sm:top-0 sm:bottom-auto sm:border-t-0 sm:border-b">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6">
        {/* Logo — desktop only */}
        <Link to="/" className="hidden sm:flex items-center gap-2 py-4">
          <span className="text-gold text-xl">💍</span>
          <span className="font-display text-lg text-cream font-semibold tracking-wide">WedPose</span>
        </Link>

        {/* Nav items */}
        <div className="flex items-center justify-around sm:justify-end sm:gap-1 w-full sm:w-auto py-2 sm:py-0">
          {NAV.map(({ to, label, icon }) => {
            const active = to === '/' ? pathname === '/' : pathname.startsWith(to)
            return (
              <Link
                key={to}
                to={to}
                className={`flex flex-col sm:flex-row items-center gap-0.5 sm:gap-2 px-4 sm:px-3 py-2 rounded-lg transition-colors font-body text-xs sm:text-sm
                  ${active ? 'text-gold' : 'text-cream-400 hover:text-cream'}`}
              >
                <span className="text-lg sm:text-base">{icon}</span>
                <span className={active ? 'font-medium' : ''}>{label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
