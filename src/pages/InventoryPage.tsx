import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Camera, Package } from 'lucide-react'
import { useApp } from '../context/AppContext'
import type { InventoryItem } from '../types'
import InventoryItemCard from '../components/inventory/InventoryItemCard'
import WasteReasonModal from '../components/inventory/WasteReasonModal'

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
          <h1 className="md-headline-small text-md-on-surface">Fridge inventory</h1>
          <p className="md-body-medium text-md-on-surface-variant">{inventory.length} items total</p>
        </div>
        <Link to="/scan" className="md-filled-button">
          <Camera size={16} />
          Scan
        </Link>
      </div>

      {inventory.length === 0 ? (
        <div className="md-surface-card flex flex-col items-center py-16 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-md-primary-container">
            <Package size={32} className="text-md-on-primary-container" />
          </div>
          <p className="md-body-medium text-md-on-surface-variant">
            Inventory is empty — scan your fridge to get started
          </p>
          <Link to="/scan" className="mt-4 md-filled-button">
            Scan fridge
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
