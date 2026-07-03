import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Camera, Package } from 'lucide-react'
import { useApp } from '../context/AppContext'
import type { InventoryItem } from '../types'
import InventoryItemCard from '../components/inventory/InventoryItemCard'
import WasteReasonModal from '../components/inventory/WasteReasonModal'
import Button from '../components/ui/Button'

export default function InventoryPage() {
  const { inventory, editInventoryItem, deleteInventoryItem, markAsWaste } = useApp()
  const [wasteItem, setWasteItem] = useState<InventoryItem | null>(null)

  const sorted = [...inventory].sort(
    (a, b) => new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime(),
  )

  return (
    <div className="page-container">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Fridge inventory</h1>
          <p className="text-sm text-gray-500">{inventory.length} items total</p>
        </div>
        <Link to="/scan">
          <Button size="sm">
            <Camera size={16} />
            Scan
          </Button>
        </Link>
      </div>

      {inventory.length === 0 ? (
        <div className="flex flex-col items-center py-16 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-fresh-50">
            <Package size={32} className="text-fresh-400" />
          </div>
          <p className="text-sm text-gray-500">Inventory is empty — scan your fridge to get started</p>
          <Link to="/scan" className="mt-4">
            <Button>Scan fridge</Button>
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {sorted.map((item) => (
            <InventoryItemCard
              key={item.id}
              item={item}
              onUpdate={editInventoryItem}
              onDelete={deleteInventoryItem}
              onMarkWaste={setWasteItem}
            />
          ))}
        </div>
      )}

      <WasteReasonModal
        open={!!wasteItem}
        itemName={wasteItem?.name ?? ''}
        onClose={() => setWasteItem(null)}
        onSelect={(reason) => wasteItem && markAsWaste(wasteItem, reason)}
      />
    </div>
  )
}
