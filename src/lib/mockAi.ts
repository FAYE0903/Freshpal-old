import type { InventoryItem, Recipe, UserProfile, WeeklyReport } from '../types'
import { getInventory, getWasteRecords, hasInventory } from './storage'

const MOCK_SCAN_RESULTS: Omit<InventoryItem, 'id' | 'addedAt'>[] = [
  { name: '西红柿', quantity: 3, unit: '个', expiryDate: daysFromNow(2), category: 'vegetable' },
  { name: '鸡蛋', quantity: 6, unit: '个', expiryDate: daysFromNow(7), category: 'dairy' },
  { name: '西兰花', quantity: 1, unit: '颗', expiryDate: daysFromNow(3), category: 'vegetable' },
  { name: '鸡胸肉', quantity: 300, unit: 'g', expiryDate: daysFromNow(2), category: 'meat' },
  { name: '牛奶', quantity: 1, unit: '盒', expiryDate: daysFromNow(5), category: 'dairy' },
  { name: '大米', quantity: 1, unit: '袋', expiryDate: daysFromNow(90), category: 'grain' },
  { name: '生抽', quantity: 1, unit: '瓶', expiryDate: daysFromNow(180), category: 'condiment' },
  { name: '苹果', quantity: 4, unit: '个', expiryDate: daysFromNow(4), category: 'fruit' },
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
    name: '西红柿炒蛋',
    description: '经典家常菜，利用现有西红柿和鸡蛋，10分钟搞定',
    cookTime: 10,
    difficulty: 'easy',
    tags: ['快手', '省钱'],
    imageEmoji: '🍳',
    ingredients: [
      { name: '西红柿', quantity: 2, unit: '个' },
      { name: '鸡蛋', quantity: 3, unit: '个' },
      { name: '生抽', quantity: 1, unit: '勺' },
    ],
    steps: [
      '西红柿切块，鸡蛋打散加少许盐',
      '热锅凉油，先炒蛋至凝固盛出',
      '下西红柿翻炒出汁，倒回鸡蛋',
      '加生抽调味，翻炒均匀即可',
    ],
  },
  {
    id: 'r2',
    name: '西兰花炒鸡胸',
    description: '高蛋白低脂，适合营养需求家庭',
    cookTime: 20,
    difficulty: 'easy',
    tags: ['营养', '健康'],
    imageEmoji: '🥦',
    ingredients: [
      { name: '西兰花', quantity: 1, unit: '颗' },
      { name: '鸡胸肉', quantity: 200, unit: 'g' },
      { name: '生抽', quantity: 1, unit: '勺' },
    ],
    steps: [
      '西兰花切小朵焯水备用',
      '鸡胸肉切条，用生抽腌制10分钟',
      '热锅少油快炒鸡胸至变色',
      '加入西兰花翻炒，调味出锅',
    ],
  },
  {
    id: 'r3',
    name: '苹果牛奶昔',
    description: '消耗即将过期的苹果，简单营养',
    cookTime: 5,
    difficulty: 'easy',
    tags: ['快手', '饮品'],
    imageEmoji: '🥤',
    ingredients: [
      { name: '苹果', quantity: 2, unit: '个' },
      { name: '牛奶', quantity: 1, unit: '盒' },
    ],
    steps: [
      '苹果去皮切块',
      '与牛奶一起放入搅拌机',
      '打至顺滑，即可饮用',
    ],
  },
  {
    id: 'r4',
    name: '蛋炒饭',
    description: '利用剩余鸡蛋和大米，零额外采购',
    cookTime: 15,
    difficulty: 'easy',
    tags: ['省钱', '快手'],
    imageEmoji: '🍚',
    ingredients: [
      { name: '大米', quantity: 2, unit: '碗' },
      { name: '鸡蛋', quantity: 2, unit: '个' },
      { name: '生抽', quantity: 1, unit: '勺' },
    ],
    steps: [
      '隔夜米饭拨散，鸡蛋打散',
      '热锅多油，先炒蛋至半熟',
      '下米饭快速翻炒',
      '加生抽调味，炒至粒粒分明',
    ],
  },
  {
    id: 'r5',
    name: '蒜蓉西兰花',
    description: '极简素食，突出食材本味',
    cookTime: 12,
    difficulty: 'easy',
    tags: ['清淡', '素食'],
    imageEmoji: '🥬',
    ingredients: [
      { name: '西兰花', quantity: 1, unit: '颗' },
      { name: '生抽', quantity: 1, unit: '勺' },
    ],
    steps: [
      '西兰花切小朵，盐水浸泡',
      '沸水中焯2分钟捞出',
      '蒜末爆香，下西兰花快炒',
      '淋生抽出锅',
    ],
  },
]

function scoreRecipe(recipe: Omit<Recipe, 'missingCount'>, profile: UserProfile, inventory: InventoryItem[]): number {
  let score = 0
  const missing = recipe.ingredients.filter((ing) => !hasInventory(ing.name, inventory)).length
  score += (recipe.ingredients.length - missing) * 10
  if (missing === 0) score += 20
  if (missing <= 1) score += 10

  if (profile.coreNeeds.includes('save_money') && recipe.tags.includes('省钱')) score += 8
  if (profile.coreNeeds.includes('nutrition') && recipe.tags.includes('营养')) score += 8
  if (profile.coreNeeds.includes('quick_meal') && recipe.cookTime <= 15) score += 8
  if (profile.coreNeeds.includes('variety') && recipe.tags.includes('多样')) score += 5

  if (profile.tastePreferences.includes('light') && recipe.tags.includes('清淡')) score += 5
  if (profile.tastePreferences.includes('spicy') && recipe.tags.includes('麻辣')) score += 5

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

  const tomatoWaste = thisWeekWaste.filter((r) => r.itemName.includes('西红柿')).length
  const suggestions: string[] = []

  if (tomatoWaste >= 2) {
    suggestions.push('由于您经常剩西红柿，建议下次购买量减少 50%')
  }
  if (thisWeekWaste.some((r) => r.reason === 'leftover')) {
    suggestions.push('本周有多份剩菜被丢弃，试试「小份烹饪」或提前规划第二餐')
  }
  if (thisWeekWaste.length === 0) {
    suggestions.push('继续保持！定期扫描冰箱可以帮您更好地规划采购')
  } else {
    suggestions.push('优先消耗临期食材，可在首页查看「待处理」提醒')
  }

  let aiMessage: string
  if (reduction >= 15) {
    aiMessage = `本周您减少了 ${reduction}% 的食物浪费，太棒了！您的努力正在让地球和钱包都受益 🌱`
  } else if (thisWeekWaste.length <= 1) {
    aiMessage = '本周浪费控制得很好！您已经在建立健康的食物管理习惯了 ✨'
  } else {
    aiMessage = '每一小步都是进步。看看下方的建议，我们一起把浪费再降一点 💪'
  }

  return {
    weekStart: weekStart.toISOString().split('T')[0],
    weekEnd: weekEnd.toISOString().split('T')[0],
    cookedItems: ['西红柿炒蛋', '西兰花炒鸡胸'],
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
