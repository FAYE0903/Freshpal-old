import { Minus, Plus, Trash2 } from 'lucide-react'
import type { InventoryItem } from '../../types'
import { CATEGORY_EMOJI } from '../../types'
import Card from '../ui/Card'
import Button from '../ui/Button'

interface InventoryItemCardProps {
  item: InventoryItem
  onUpdate: (id: string, updates: Partial<InventoryItem>) => void
  onDelete: (id: string) => void
  onMarkWaste: (item: InventoryItem) => void
}

function getExpiryStatus(expiryDate: string): { label: string; color: string } {
  const daysLeft = Math.ceil(
    (new Date(expiryDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24),
  )
  if (daysLeft <= 0) return { label: 'Expired', color: 'text-red-500 bg-red-50' }
  if (daysLeft <= 2) return { label: `${daysLeft}d`, color: 'text-warm-500 bg-warm-50' }
  if (daysLeft <= 5) return { label: `${daysLeft}d`, color: 'text-yellow-600 bg-yellow-50' }
  return { label: `${daysLeft}d`, color: 'text-fresh-600 bg-fresh-50' }
}

export default function InventoryItemCard({
  item,
  onUpdate,
  onDelete,
  onMarkWaste,
}: InventoryItemCardProps) {
  const status = getExpiryStatus(item.expiryDate)

  return (
    <Card padding="sm">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-fresh-50 text-xl">
          {CATEGORY_EMOJI[item.category] ?? '📦'}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-medium text-gray-900">{item.name}</p>
              <div className="mt-1 flex items-center gap-2">
                <div className="flex items-center gap-1 rounded-lg bg-gray-50 px-1">
                  <button
                    type="button"
                    onClick={() => onUpdate(item.id, { quantity: Math.max(1, item.quantity - 1) })}
                    className="rounded p-1 text-gray-400 hover:text-gray-600"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="min-w-[2rem] text-center text-sm font-medium">
                    {item.quantity}{item.unit}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdate(item.id, { quantity: item.quantity + 1 })}
                    className="rounded p-1 text-gray-400 hover:text-gray-600"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${status.color}`}>
                  {status.label}
                </span>
              </div>
            </div>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <label className="text-xs text-gray-400">Expiry</label>
            <input
              type="date"
              value={item.expiryDate}
              onChange={(e) => onUpdate(item.id, { expiryDate: e.target.value })}
              className="rounded-lg border border-gray-200 px-2 py-1 text-xs text-gray-700"
            />
          </div>
          <div className="mt-3 flex gap-2">
            <Button size="sm" variant="danger" onClick={() => onMarkWaste(item)}>
              Mark as waste
            </Button>
            <button
              type="button"
              onClick={() => onDelete(item.id)}
              className="rounded-lg p-1.5 text-gray-300 hover:bg-gray-50 hover:text-red-400"
              aria-label="Delete"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </Card>
  )
}
