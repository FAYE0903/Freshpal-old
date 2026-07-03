import type { InventoryItem, Recipe, UserProfile, WeeklyReport } from '../types'
import { getInventory, getWasteRecords, hasInventory } from './storage'

const MOCK_SCAN_RESULTS: Omit<InventoryItem, 'id' | 'addedAt'>[] = [
  { name: 'Tomatoes', quantity: 3, unit: 'pcs', expiryDate: daysFromNow(2), category: 'vegetable' },
  { name: 'Eggs', quantity: 6, unit: 'pcs', expiryDate: daysFromNow(7), category: 'dairy' },
  { name: 'Broccoli', quantity: 1, unit: 'head', expiryDate: daysFromNow(3), category: 'vegetable' },
  { name: 'Chicken Breast', quantity: 300, unit: 'g', expiryDate: daysFromNow(2), category: 'meat' },
  { name: 'Milk', quantity: 1, unit: 'carton', expiryDate: daysFromNow(5), category: 'dairy' },
  { name: 'Rice', quantity: 1, unit: 'bag', expiryDate: daysFromNow(90), category: 'grain' },
  { name: 'Soy Sauce', quantity: 1, unit: 'bottle', expiryDate: daysFromNow(180), category: 'condiment' },
  { name: 'Apples', quantity: 4, unit: 'pcs', expiryDate: daysFromNow(4), category: 'fruit' },
]

function daysFromNow(days: number): string {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return d.toISOString().split('T')[0]
}

function uid(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

export async function simulateFridgeScan(): Promise<InventoryItem[]> {
  await delay(2800)
  const now = new Date().toISOString()
  return MOCK_SCAN_RESULTS.map((item) => ({
    ...item,
    id: uid(),
    addedAt: now,
  }))
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

const ALL_RECIPES: Omit<Recipe, 'missingCount'>[] = [
  {
    id: 'r1',
    name: 'Scrambled Eggs with Tomatoes',
    description: 'A classic home dish using tomatoes and eggs — ready in 10 minutes',
    cookTime: 10,
    difficulty: 'easy',
    tags: ['Quick', 'Budget'],
    imageEmoji: '🍳',
    ingredients: [
      { name: 'Tomatoes', quantity: 2, unit: 'pcs' },
      { name: 'Eggs', quantity: 3, unit: 'pcs' },
      { name: 'Soy Sauce', quantity: 1, unit: 'tbsp' },
    ],
    steps: [
      'Dice tomatoes; beat eggs with a pinch of salt',
      'Heat oil in a pan, scramble eggs until set, then remove',
      'Stir-fry tomatoes until juicy, return eggs to the pan',
      'Season with soy sauce and toss until combined',
    ],
  },
  {
    id: 'r2',
    name: 'Broccoli Chicken Stir-Fry',
    description: 'High-protein, low-fat — great for nutrition-focused households',
    cookTime: 20,
    difficulty: 'easy',
    tags: ['Nutrition', 'Healthy'],
    imageEmoji: '🥦',
    ingredients: [
      { name: 'Broccoli', quantity: 1, unit: 'head' },
      { name: 'Chicken Breast', quantity: 200, unit: 'g' },
      { name: 'Soy Sauce', quantity: 1, unit: 'tbsp' },
    ],
    steps: [
      'Cut broccoli into florets and blanch briefly',
      'Slice chicken and marinate in soy sauce for 10 minutes',
      'Sear chicken in a hot pan with minimal oil',
      'Add broccoli, stir-fry, season, and serve',
    ],
  },
  {
    id: 'r3',
    name: 'Apple Milkshake',
    description: 'Use up apples before they expire — simple and nutritious',
    cookTime: 5,
    difficulty: 'easy',
    tags: ['Quick', 'Drink'],
    imageEmoji: '🥤',
    ingredients: [
      { name: 'Apples', quantity: 2, unit: 'pcs' },
      { name: 'Milk', quantity: 1, unit: 'carton' },
    ],
    steps: [
      'Peel and core apples, then cut into chunks',
      'Blend with milk until smooth',
      'Pour and serve immediately',
    ],
  },
  {
    id: 'r4',
    name: 'Egg Fried Rice',
    description: 'Use leftover eggs and rice — zero extra shopping needed',
    cookTime: 15,
    difficulty: 'easy',
    tags: ['Budget', 'Quick'],
    imageEmoji: '🍚',
    ingredients: [
      { name: 'Rice', quantity: 2, unit: 'bowls' },
      { name: 'Eggs', quantity: 2, unit: 'pcs' },
      { name: 'Soy Sauce', quantity: 1, unit: 'tbsp' },
    ],
    steps: [
      'Break up day-old rice; beat eggs lightly',
      'Heat plenty of oil, scramble eggs until half set',
      'Add rice and stir-fry quickly over high heat',
      'Season with soy sauce until grains are separate',
    ],
  },
  {
    id: 'r5',
    name: 'Garlic Broccoli',
    description: 'Minimalist vegetarian dish that highlights fresh ingredients',
    cookTime: 12,
    difficulty: 'easy',
    tags: ['Light', 'Vegetarian'],
    imageEmoji: '🥬',
    ingredients: [
      { name: 'Broccoli', quantity: 1, unit: 'head' },
      { name: 'Soy Sauce', quantity: 1, unit: 'tbsp' },
    ],
    steps: [
      'Cut broccoli into florets and soak in salted water',
      'Blanch in boiling water for 2 minutes, then drain',
      'Sauté minced garlic, add broccoli and stir-fry',
      'Finish with soy sauce and serve',
    ],
  },
]

function scoreRecipe(recipe: Omit<Recipe, 'missingCount'>, profile: UserProfile, inventory: InventoryItem[]): number {
  let score = 0
  const missing = recipe.ingredients.filter((ing) => !hasInventory(ing.name, inventory)).length
  score += (recipe.ingredients.length - missing) * 10
  if (missing === 0) score += 20
  if (missing <= 1) score += 10

  if (profile.coreNeeds.includes('save_money') && recipe.tags.includes('Budget')) score += 8
  if (profile.coreNeeds.includes('nutrition') && recipe.tags.includes('Nutrition')) score += 8
  if (profile.coreNeeds.includes('quick_meal') && recipe.cookTime <= 15) score += 8
  if (profile.coreNeeds.includes('variety') && recipe.tags.includes('Variety')) score += 5

  if (profile.tastePreferences.includes('light') && recipe.tags.includes('Light')) score += 5
  if (profile.tastePreferences.includes('spicy') && recipe.tags.includes('Spicy')) score += 5

  return score
}

export function getRecommendedRecipes(profile: UserProfile): Recipe[] {
  const inventory = getInventory()
  const scored = ALL_RECIPES.map((recipe) => ({
    ...recipe,
    missingCount: recipe.ingredients.filter((ing) => !hasInventory(ing.name, inventory)).length,
    score: scoreRecipe(recipe, profile, inventory),
  }))

  return scored
    .sort((a, b) => a.missingCount - b.missingCount || b.score - a.score)
    .slice(0, 3)
}

export function getRecipeById(id: string): Recipe | undefined {
  const inventory = getInventory()
  const recipe = ALL_RECIPES.find((r) => r.id === id)
  if (!recipe) return undefined
  return {
    ...recipe,
    missingCount: recipe.ingredients.filter((ing) => !hasInventory(ing.name, inventory)).length,
  }
}

export function generateWeeklyReport(): WeeklyReport {
  const wasteRecords = getWasteRecords()
  const now = new Date()
  const weekStart = new Date(now)
  weekStart.setDate(now.getDate() - now.getDay())
  const weekEnd = new Date(weekStart)
  weekEnd.setDate(weekStart.getDate() + 6)

  const thisWeekWaste = wasteRecords.filter((r) => {
    const d = new Date(r.date)
    return d >= weekStart && d <= weekEnd
  })

  const lastWeekCount = Math.max(thisWeekWaste.length + 2, 3)
  const reduction = Math.round(((lastWeekCount - thisWeekWaste.length) / lastWeekCount) * 100)

  const tomatoWaste = thisWeekWaste.filter((r) => r.itemName.toLowerCase().includes('tomato')).length
  const suggestions: string[] = []

  if (tomatoWaste >= 2) {
    suggestions.push('You often have leftover tomatoes — try buying 50% less next time')
  }
  if (thisWeekWaste.some((r) => r.reason === 'leftover')) {
    suggestions.push('Several leftovers were discarded this week — try smaller portions or plan a second meal')
  }
  if (thisWeekWaste.length === 0) {
    suggestions.push('Keep it up! Regular fridge scans help you plan smarter grocery trips')
  } else {
    suggestions.push('Use expiring items first — check the Priority section on Home')
  }

  let aiMessage: string
  if (reduction >= 15) {
    aiMessage = `You cut food waste by ${reduction}% this week — amazing! Your effort helps the planet and your wallet 🌱`
  } else if (thisWeekWaste.length <= 1) {
    aiMessage = 'Great waste control this week! You are building healthy food management habits ✨'
  } else {
    aiMessage = 'Every small step counts. See the tips below — let us bring waste down together 💪'
  }

  return {
    weekStart: weekStart.toISOString().split('T')[0],
    weekEnd: weekEnd.toISOString().split('T')[0],
    cookedItems: ['Scrambled Eggs with Tomatoes', 'Broccoli Chicken Stir-Fry'],
    wastedItems: thisWeekWaste,
    wasteReductionPercent: Math.max(0, reduction),
    aiMessage,
    suggestions,
  }
}

export function getMissingIngredients(recipe: Recipe): Recipe['ingredients'] {
  const inventory = getInventory()
  return recipe.ingredients.filter((ing) => !hasInventory(ing.name, inventory))
}
