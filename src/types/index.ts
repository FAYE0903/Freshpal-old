export type TastePreference = 'light' | 'spicy' | 'sweet' | 'savory'
export type CoreNeed = 'save_money' | 'nutrition' | 'quick_meal' | 'variety'

export interface UserProfile {
  householdSize: number
  tastePreferences: TastePreference[]
  coreNeeds: CoreNeed[]
  onboardingComplete: boolean
}

export interface InventoryItem {
  id: string
  name: string
  quantity: number
  unit: string
  expiryDate: string
  addedAt: string
  category: string
}

export type WasteReason = 'expired' | 'spoiled' | 'leftover'

export interface WasteRecord {
  id: string
  itemName: string
  quantity: number
  unit: string
  reason: WasteReason
  date: string
}

export interface RecipeIngredient {
  name: string
  quantity: number
  unit: string
}

export interface Recipe {
  id: string
  name: string
  description: string
  cookTime: number
  difficulty: 'easy' | 'medium'
  tags: string[]
  ingredients: RecipeIngredient[]
  steps: string[]
  imageEmoji: string
  missingCount: number
}

export interface ShoppingItem {
  id: string
  name: string
  quantity: number
  unit: string
  recipeId: string
  recipeName: string
  checked: boolean
}

export interface ScheduledMeal {
  id: string
  recipeId: string
  recipeName: string
  scheduledDate: string
  note?: string
}

export interface WeeklyReport {
  weekStart: string
  weekEnd: string
  cookedItems: string[]
  wastedItems: WasteRecord[]
  wasteReductionPercent: number
  aiMessage: string
  suggestions: string[]
}

export const TASTE_LABELS: Record<TastePreference, string> = {
  light: '清淡',
  spicy: '麻辣',
  sweet: '偏甜',
  savory: '咸鲜',
}

export const CORE_NEED_LABELS: Record<CoreNeed, string> = {
  save_money: '省钱',
  nutrition: '营养健康',
  quick_meal: '快手菜',
  variety: '多样尝鲜',
}

export const WASTE_REASON_LABELS: Record<WasteReason, string> = {
  expired: '过期',
  spoiled: '变质',
  leftover: '剩菜',
}

export const CATEGORY_EMOJI: Record<string, string> = {
  vegetable: '🥬',
  fruit: '🍎',
  meat: '🥩',
  dairy: '🥛',
  grain: '🌾',
  condiment: '🧂',
  other: '📦',
}
