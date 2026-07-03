import { BarChart3, ChefHat, Home, Refrigerator, ShoppingCart } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/', icon: Home, label: '首页' },
  { to: '/inventory', icon: Refrigerator, label: '库存' },
  { to: '/recipes', icon: ChefHat, label: '菜谱' },
  { to: '/shopping', icon: ShoppingCart, label: '清单' },
  { to: '/report', icon: BarChart3, label: '报告' },
]

export default function BottomNav() {
  return (
    <nav className="app-bottom-nav">
      <div className="app-bottom-nav-inner">
        {tabs.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              [
                'flex min-w-[56px] flex-col items-center gap-0.5 rounded-xl px-2 py-1.5 text-[10px] transition-colors active:scale-95',
                isActive ? 'font-semibold text-fresh-600' : 'text-gray-400',
              ].join(' ')
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
