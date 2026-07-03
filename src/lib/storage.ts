import type {
  InventoryItem,
  Recipe,
  ScheduledMeal,
  ShoppingItem,
  UserProfile,
  WasteRecord,
  WeeklyReport,
} from '../types'

const KEYS = {
  profile: 'freshpal_profile',
  inventory: 'freshpal_inventory',
  shopping: 'freshpal_shopping',
  waste: 'freshpal_waste',
  scheduled: 'freshpal_scheduled',
  report: 'freshpal_report',
  lastScan: 'freshpal_last_scan',
} as const

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function save<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export function getProfile(): UserProfile {
  return load<UserProfile>(KEYS.profile, {
    householdSize: 2,
    tastePreferences: ['light'],
    coreNeeds: ['nutrition'],
    onboardingComplete: true,
  })
}

export function saveProfile(profile: UserProfile): void {
  save(KEYS.profile, profile)
}

export function getInventory(): InventoryItem[] {
  return load<InventoryItem[]>(KEYS.inventory, [])
}

export function saveInventory(items: InventoryItem[]): void {
  save(KEYS.inventory, items)
}

export function addInventoryItems(items: InventoryItem[]): void {
  const existing = getInventory()
  saveInventory([...existing, ...items])
}

export function updateInventoryItem(id: string, updates: Partial<InventoryItem>): void {
  const items = getInventory().map((item) =>
    item.id === id ? { ...item, ...updates } : item,
  )
  saveInventory(items)
}

export function removeInventoryItem(id: string): void {
  saveInventory(getInventory().filter((item) => item.id !== id))
}

export function getShoppingList(): ShoppingItem[] {
  return load<ShoppingItem[]>(KEYS.shopping, [])
}

export function saveShoppingList(items: ShoppingItem[]): void {
  save(KEYS.shopping, items)
}

export function toggleShoppingItem(id: string): void {
  const items = getShoppingList().map((item) =>
    item.id === id ? { ...item, checked: !item.checked } : item,
  )
  saveShoppingList(items)
}

export function getWasteRecords(): WasteRecord[] {
  return load<WasteRecord[]>(KEYS.waste, [])
}

export function addWasteRecord(record: WasteRecord): void {
  save(KEYS.waste, [...getWasteRecords(), record])
}

export function getScheduledMeals(): ScheduledMeal[] {
  return load<ScheduledMeal[]>(KEYS.scheduled, [])
}

export function addScheduledMeal(meal: ScheduledMeal): void {
  save(KEYS.scheduled, [...getScheduledMeals(), meal])
}

export function getWeeklyReport(): WeeklyReport | null {
  return load<WeeklyReport | null>(KEYS.report, null)
}

export function saveWeeklyReport(report: WeeklyReport): void {
  save(KEYS.report, report)
}

export function getLastScanTime(): string | null {
  return localStorage.getItem(KEYS.lastScan)
}

export function setLastScanTime(): void {
  localStorage.setItem(KEYS.lastScan, new Date().toISOString())
}

export function markItemCooked(itemName: string): void {
  const report = getWeeklyReport()
  if (report) {
    report.cookedItems = [...report.cookedItems, itemName]
    saveWeeklyReport(report)
  }
}

export function getExpiringItems(days = 3): InventoryItem[] {
  const now = new Date()
  const threshold = new Date(now)
  threshold.setDate(threshold.getDate() + days)

  return getInventory().filter((item) => {
    const expiry = new Date(item.expiryDate)
    return expiry <= threshold
  })
}

export function hasInventory(name: string, inventory: InventoryItem[]): boolean {
  return inventory.some(
    (item) => item.name.includes(name) || name.includes(item.name),
  )
}

export function countMissingIngredients(
  recipe: Recipe,
  inventory: InventoryItem[],
): number {
  return recipe.ingredients.filter((ing) => !hasInventory(ing.name, inventory)).length
}
