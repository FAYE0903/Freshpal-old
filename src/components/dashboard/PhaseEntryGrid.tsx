import { Link } from 'react-router-dom'
import { BarChart3, CalendarDays, ShoppingCart } from 'lucide-react'

const phaseEntries = [
  {
    phase: 1,
    to: '/planner',
    icon: CalendarDays,
    title: 'Diet & Meal Planner',
    subtitle: 'User setup',
  },
  {
    phase: 2,
    to: '/grocery',
    icon: ShoppingCart,
    title: 'Anti-Impulse Grocery List',
    subtitle: 'Checkout log',
  },
  {
    phase: 6,
    to: '/analytics',
    icon: BarChart3,
    title: 'Food Waste AI Report',
    subtitle: 'Analytics',
  },
] as const

/** Static M3 grid entry points for Phases 1, 2, and 6 on the dashboard. */
export default function PhaseEntryGrid() {
  return (
    <section className="phase-entry-grid" aria-label="Feature shortcuts">
      <h2 className="md-title-small phase-entry-grid__heading">Quick Access</h2>

      <ul className="phase-entry-grid__list">
        {phaseEntries.map(({ phase, to, icon: Icon, title, subtitle }) => (
          <li key={phase} className="phase-entry-grid__item">
            <Link
              to={to}
              className="phase-entry-card"
              aria-label={`${title}, Phase ${phase}, ${subtitle}`}
            >
              {/* Phase chip — absolute top-right, never overlaps body text */}
              <span className="phase-entry-card__chip" aria-hidden>
                Phase {phase}
              </span>

              <div className="phase-entry-card__body">
                <div className="phase-entry-card__icon" aria-hidden>
                  <Icon size={22} strokeWidth={2} />
                </div>

                <div className="phase-entry-card__content">
                  <span className="phase-entry-card__title">{title}</span>
                  <span className="phase-entry-card__subtitle">{subtitle}</span>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
