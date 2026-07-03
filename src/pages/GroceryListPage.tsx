import { Link } from 'react-router-dom'
import { ArrowLeft, Check } from 'lucide-react'

const mockPurchasedItems = [
  { id: '1', name: 'Soy Sauce', quantity: '1 bottle' },
  { id: '2', name: 'Spring Onions', quantity: '1 bunch' },
  { id: '3', name: 'Garlic', quantity: '1 head' },
  { id: '4', name: 'Ginger', quantity: '200 g' },
]

/** Phase 2 placeholder — static anti-impulse grocery checkout log. */
export default function GroceryListPage() {
  return (
    <div className="page-container">
      <Link to="/" className="mb-4 inline-flex items-center gap-1 text-md-primary md-label-large">
        <ArrowLeft size={18} />
        Back to Dashboard
      </Link>
      <h1 className="md-headline-small mb-2 text-md-on-surface">Anti-Impulse Grocery List</h1>
      <p className="md-body-medium mb-6 text-md-on-surface-variant">
        Phase 2 · Crossed-out checkout log from recent grocery trip (mock data).
      </p>
      <ul className="flex flex-col gap-2">
        {mockPurchasedItems.map((item) => (
          <li key={item.id} className="md-surface-card flex items-center gap-3 p-4">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-md-primary-container text-md-on-primary-container">
              <Check size={14} strokeWidth={3} />
            </span>
            <span className="flex-1 line-through md-body-large text-md-on-surface-variant">
              {item.name}
            </span>
            <span className="md-body-small text-md-on-surface-variant">{item.quantity}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
