import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import type {
  InventoryItem,
  Recipe,
  ScheduledMeal,
  ShoppingItem,
  UserProfile,
  WasteRecord,
  WeeklyReport,
} from '../types'
import {
  addInventoryItems,
  addScheduledMeal,
  addWasteRecord,
  getExpiringItems,
  getInventory,
  getProfile,
  getScheduledMeals,
  getShoppingList,
  getWeeklyReport,
  getWasteRecords,
  removeInventoryItem,
  saveInventory,
  saveProfile,
  saveShoppingList,
  saveWeeklyReport,
  setLastScanTime,
  toggleShoppingItem,
  updateInventoryItem,
} from '../lib/storage'
import { MOCK_FRIDGE_INVENTORY } from '../data/mockInventory'
import { generateWeeklyReport, getRecommendedRecipes, getRecipeById } from '../lib/mockAi'

const INVENTORY_SEEDED_KEY = 'freshpal_inventory_seeded'

interface AppState {
  profile: UserProfile
  inventory: InventoryItem[]
  shoppingList: ShoppingItem[]
  wasteRecords: WasteRecord[]
  scheduledMeals: ScheduledMeal[]
  weeklyReport: WeeklyReport | null
  expiringItems: InventoryItem[]
  recommendedRecipes: Recipe[]
}

interface AppContextValue extends AppState {
  completeOnboarding: (profile: Omit<UserProfile, 'onboardingComplete'>) => void
  mergeScanResults: (items: InventoryItem[]) => void
  editInventoryItem: (id: string, updates: Partial<InventoryItem>) => void
  deleteInventoryItem: (id: string) => void
  markAsWaste: (item: InventoryItem, reason: WasteRecord['reason']) => void
  generateShoppingListFromRecipe: (recipeId: string) => void
  checkShoppingItem: (id: string) => void
  scheduleRecipe: (recipeId: string, date: string, note?: string) => void
  refreshReport: () => void
  refresh: () => void
  getRecipe: (id: string) => Recipe | undefined
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => buildState())

  const refresh = useCallback(() => {
    setState(buildState())
  }, [])

  useEffect(() => {
    seedPhase3InventoryIfNeeded()
    refresh()
  }, [refresh])

  const completeOnboarding = useCallback(
    (data: Omit<UserProfile, 'onboardingComplete'>) => {
      const profile: UserProfile = { ...data, onboardingComplete: true }
      saveProfile(profile)
      refresh()
    },
    [refresh],
  )

  const mergeScanResults = useCallback(
    (items: InventoryItem[]) => {
      addInventoryItems(items)
      setLastScanTime()
      refresh()
    },
    [refresh],
  )

  const editInventoryItem = useCallback(
    (id: string, updates: Partial<InventoryItem>) => {
      updateInventoryItem(id, updates)
      refresh()
    },
    [refresh],
  )

  const deleteInventoryItem = useCallback(
    (id: string) => {
      removeInventoryItem(id)
      refresh()
    },
    [refresh],
  )

  const markAsWaste = useCallback(
    (item: InventoryItem, reason: WasteRecord['reason']) => {
      addWasteRecord({
        id: `${Date.now()}`,
        itemName: item.name,
        quantity: item.quantity,
        unit: item.unit,
        reason,
        date: new Date().toISOString(),
      })
      removeInventoryItem(item.id)
      refresh()
    },
    [refresh],
  )

  const generateShoppingListFromRecipe = useCallback(
    (recipeId: string) => {
      const recipe = getRecipeById(recipeId)
      if (!recipe) return
      const inventory = getInventory()
      const missing = recipe.ingredients.filter(
        (ing) => !inventory.some((i) => i.name.includes(ing.name) || ing.name.includes(i.name)),
      )
      const newItems: ShoppingItem[] = missing.map((ing) => ({
        id: `${recipeId}-${ing.name}-${Date.now()}`,
        name: ing.name,
        quantity: ing.quantity,
        unit: ing.unit,
        recipeId: recipe.id,
        recipeName: recipe.name,
        checked: false,
      }))
      const existing = getShoppingList().filter((s) => s.recipeId !== recipeId)
      saveShoppingList([...existing, ...newItems])
      refresh()
    },
    [refresh],
  )

  const checkShoppingItem = useCallback(
    (id: string) => {
      toggleShoppingItem(id)
      refresh()
    },
    [refresh],
  )

  const scheduleRecipe = useCallback(
    (recipeId: string, date: string, note?: string) => {
      const recipe = getRecipeById(recipeId)
      if (!recipe) return
      addScheduledMeal({
        id: `${Date.now()}`,
        recipeId,
        recipeName: recipe.name,
        scheduledDate: date,
        note,
      })
      refresh()
    },
    [refresh],
  )

  const refreshReport = useCallback(() => {
    const report = generateWeeklyReport()
    saveWeeklyReport(report)
    refresh()
  }, [refresh])

  const getRecipe = useCallback((id: string) => getRecipeById(id), [])

  return (
    <AppContext.Provider
      value={{
        ...state,
        completeOnboarding,
        mergeScanResults,
        editInventoryItem,
        deleteInventoryItem,
        markAsWaste,
        generateShoppingListFromRecipe,
        checkShoppingItem,
        scheduleRecipe,
        refreshReport,
        refresh,
        getRecipe,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

/** Seed Phase 3 fridge inventory once so mock data is shared across the tree. */
function seedPhase3InventoryIfNeeded(): void {
  try {
    if (localStorage.getItem(INVENTORY_SEEDED_KEY)) return
    if (getInventory().length === 0) {
      saveInventory(MOCK_FRIDGE_INVENTORY)
    }
    localStorage.setItem(INVENTORY_SEEDED_KEY, '1')
  } catch {
    // localStorage unavailable — in-memory state still refreshes on next action
  }
}

function buildState(): AppState {
  const profile = getProfile()
  return {
    profile,
    inventory: getInventory(),
    shoppingList: getShoppingList(),
    wasteRecords: getWasteRecords(),
    scheduledMeals: getScheduledMeals(),
    weeklyReport: getWeeklyReport(),
    expiringItems: getExpiringItems(3),
    recommendedRecipes: profile.onboardingComplete ? getRecommendedRecipes(profile) : [],
  }
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
