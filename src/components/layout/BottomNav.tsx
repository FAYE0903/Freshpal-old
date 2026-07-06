import { BarChart3, Home, Refrigerator } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const destinations = [
  { to: '/', icon: Home, label: 'Home', end: true },
  { to: '/inventory', icon: Refrigerator, label: 'Inventory', end: false },
  { to: '/analytics', icon: BarChart3, label: 'Analytics', end: false },
] as const

/** Material Design 3 bottom Navigation Bar — 3 primary destinations. */
export default function BottomNav() {
  return (
    <nav className="md-navigation-bar" aria-label="Main navigation">
      <div className="md-navigation-bar__inner">
        {destinations.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              ['md-navigation-tab', isActive ? 'md-navigation-tab--active' : ''].join(' ')
            }
          >
            {({ isActive }) => (
              <>
                <span className="md-navigation-tab__indicator" aria-hidden />
                <span className="md-navigation-tab__icon" aria-hidden>
                  <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                </span>
                <span className="md-navigation-tab__label">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
