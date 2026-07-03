import { Check } from 'lucide-react'
import type { ShoppingItem } from '../../types'
import Card from '../ui/Card'

interface ShoppingListItemProps {
  item: ShoppingItem
  onToggle: (id: string) => void
}

export default function ShoppingListItem({ item, onToggle }: ShoppingListItemProps) {
  return (
    <Card
      padding="sm"
      onClick={() => onToggle(item.id)}
      className={item.checked ? 'opacity-60' : ''}
    >
      <div className="flex items-center gap-3">
        <div
          className={[
            'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
            item.checked
              ? 'border-fresh-500 bg-fresh-500 text-white'
              : 'border-gray-300 bg-white',
          ].join(' ')}
        >
          {item.checked && <Check size={14} strokeWidth={3} />}
        </div>
        <div className="min-w-0 flex-1">
          <p
            className={[
              'font-medium text-gray-900 transition-all',
              item.checked ? 'line-through text-gray-400' : '',
            ].join(' ')}
          >
            {item.name}
          </p>
          <p className="text-xs text-gray-400">
            {item.quantity}{item.unit} · from &quot;{item.recipeName}&quot;
          </p>
        </div>
      </div>
    </Card>
  )
}
