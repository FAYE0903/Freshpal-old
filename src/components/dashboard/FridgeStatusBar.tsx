import { Refrigerator } from 'lucide-react'
import { useApp } from '../../context/AppContext'

/** Dynamic Phase 3 smart fridge inventory status strip for the dashboard. */
export default function FridgeStatusBar() {
  const { inventory, expiringItems } = useApp()

  let message: string
  if (inventory.length === 0) {
    message = 'Fridge inventory is empty'
  } else if (expiringItems.length > 0) {
    const count = expiringItems.length
    message = `${count} item${count === 1 ? '' : 's'} expiring soon`
  } else {
    message = `${inventory.length} item${inventory.length === 1 ? '' : 's'} in fridge`
  }

  const isAlert = expiringItems.length > 0

  return (
    <div
      className={[
        'md-fridge-status-bar',
        isAlert ? 'md-fridge-status-bar--alert' : '',
      ].join(' ')}
      role="status"
      aria-live="polite"
    >
      <div className="md-fridge-status-bar__icon" aria-hidden>
        <Refrigerator size={20} strokeWidth={2} />
      </div>
      <div className="md-fridge-status-bar__content">
        <span className="md-fridge-status-bar__label">Smart Fridge Inventory</span>
        <span className="md-fridge-status-bar__message">{message}</span>
      </div>
    </div>
  )
}
