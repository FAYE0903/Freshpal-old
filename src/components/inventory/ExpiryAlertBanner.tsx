import { AlertTriangle } from 'lucide-react'
import type { InventoryItem } from '../../types'
import { CATEGORY_EMOJI } from '../../types'
import Card from '../ui/Card'

interface ExpiryAlertBannerProps {
  items: InventoryItem[]
  onItemClick: (item: InventoryItem) => void
}

export default function ExpiryAlertBanner({ items, onItemClick }: ExpiryAlertBannerProps) {
  if (items.length === 0) return null

  return (
    <Card className="border border-warm-200 bg-gradient-to-r from-warm-50 to-white" padding="md">
      <div className="mb-3 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-warm-100">
          <AlertTriangle size={16} className="text-warm-500" />
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900">Expiring soon</p>
          <p className="text-xs text-gray-500">{items.length} items need attention</p>
        </div>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {items.map((item) => {
          const daysLeft = Math.ceil(
            (new Date(item.expiryDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24),
          )
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onItemClick(item)}
              className="flex shrink-0 items-center gap-2 rounded-xl border border-warm-200 bg-white px-3 py-2 text-left transition-colors hover:border-warm-300"
            >
              <span className="text-lg">{CATEGORY_EMOJI[item.category] ?? '📦'}</span>
              <div>
                <p className="text-sm font-medium text-gray-800">{item.name}</p>
                <p className="text-xs text-warm-500">
                  {daysLeft <= 0 ? 'Expired' : `Expires in ${daysLeft} day${daysLeft === 1 ? '' : 's'}`}
                </p>
              </div>
            </button>
          )
        })}
      </div>
    </Card>
  )
}
