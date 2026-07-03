import type { InventoryItem } from '../types'

function daysFromNow(days: number): string {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date.toISOString().split('T')[0]
}

/** Phase 3 fridge inventory seed data — shared globally via AppContext. */
export const MOCK_FRIDGE_INVENTORY: InventoryItem[] = [
  {
    id: 'inv-beef',
    name: 'Beef',
    quantity: 300,
    unit: 'g',
    expiryDate: daysFromNow(2),
    addedAt: new Date().toISOString(),
    category: 'meat',
  },
  {
    id: 'inv-broccoli',
    name: 'Broccoli',
    quantity: 1,
    unit: 'head',
    expiryDate: daysFromNow(1),
    addedAt: new Date().toISOString(),
    category: 'vegetable',
  },
  {
    id: 'inv-carrots',
    name: 'Carrots',
    quantity: 500,
    unit: 'g',
    expiryDate: daysFromNow(1),
    addedAt: new Date().toISOString(),
    category: 'vegetable',
  },
  {
    id: 'inv-milk',
    name: 'Milk',
    quantity: 1,
    unit: 'L',
    expiryDate: daysFromNow(5),
    addedAt: new Date().toISOString(),
    category: 'dairy',
  },
  {
    id: 'inv-eggs',
    name: 'Eggs',
    quantity: 6,
    unit: 'pcs',
    expiryDate: daysFromNow(7),
    addedAt: new Date().toISOString(),
    category: 'dairy',
  },
]
