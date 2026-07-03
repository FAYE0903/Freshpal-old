import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Camera, ChefHat, ShoppingCart, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'
import type { InventoryItem } from '../types'
import ExpiryAlertBanner from '../components/inventory/ExpiryAlertBanner'
import WasteReasonModal from '../components/inventory/WasteReasonModal'
import RecipeCard from '../components/recipes/RecipeCard'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Modal from '../components/ui/Modal'

export default function HomePage() {
  const navigate = useNavigate()
  const {
    profile,
    inventory,
    expiringItems,
    recommendedRecipes,
    scheduledMeals,
    markAsWaste,
  } = useApp()
  const [wasteItem, setWasteItem] = useState<InventoryItem | null>(null)
  const [expiryModal, setExpiryModal] = useState<InventoryItem | null>(null)

  const upcomingMeal = scheduledMeals
    .filter((m) => new Date(m.scheduledDate) >= new Date())
    .sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate))[0]

  return (
    <div className="page-container">
      <header className="mb-6">
        <p className="text-sm text-gray-500">欢迎回来 👋</p>
        <h1 className="text-2xl font-bold text-gray-900">
          {profile.householdSize} 人家庭的冰箱
        </h1>
      </header>

      {expiringItems.length > 0 && (
        <div className="mb-6">
          <ExpiryAlertBanner
            items={expiringItems}
            onItemClick={(item) => setExpiryModal(item)}
          />
        </div>
      )}

      <div className="mb-6 grid grid-cols-2 gap-3">
        <Link to="/scan">
          <Card className="flex flex-col items-center gap-2 bg-gradient-to-br from-fresh-500 to-fresh-600 text-white shadow-float">
            <Camera size={28} />
            <span className="text-sm font-semibold">扫描冰箱</span>
            <span className="text-xs text-fresh-100">AI 拍照识别</span>
          </Card>
        </Link>
        <Link to="/shopping">
          <Card className="flex flex-col items-center gap-2">
            <ShoppingCart size={28} className="text-fresh-600" />
            <span className="text-sm font-semibold text-gray-900">购买清单</span>
            <span className="text-xs text-gray-400">超市划线核销</span>
          </Card>
        </Link>
      </div>

      <Card className="mb-6 bg-gradient-to-r from-fresh-50 to-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400">当前库存</p>
            <p className="text-2xl font-bold text-fresh-700">{inventory.length} 项</p>
          </div>
          <Link to="/inventory" className="text-sm font-medium text-fresh-600">
            查看全部 →
          </Link>
        </div>
      </Card>

      {upcomingMeal && (
        <Card className="mb-6 border border-fresh-200">
          <div className="flex items-center gap-2 text-xs text-fresh-600">
            <ChefHat size={14} />
            已预约做饭
          </div>
          <p className="mt-1 font-semibold text-gray-900">{upcomingMeal.recipeName}</p>
          <p className="text-xs text-gray-400">
            {new Date(upcomingMeal.scheduledDate).toLocaleDateString('zh-CN')}
            {upcomingMeal.note && ` · ${upcomingMeal.note}`}
          </p>
        </Card>
      )}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-fresh-500" />
            <h2 className="font-semibold text-gray-900">今日推荐菜谱</h2>
          </div>
          <Link to="/recipes" className="text-sm text-fresh-600">
            全部 →
          </Link>
        </div>
        {inventory.length === 0 ? (
          <Card className="text-center">
            <p className="text-sm text-gray-500">先扫描冰箱，AI 将为您推荐合适菜谱</p>
            <Link to="/scan" className="mt-3 inline-block">
              <Button size="sm">去扫描</Button>
            </Link>
          </Card>
        ) : (
          <div className="flex flex-col gap-3">
            {recommendedRecipes.slice(0, 2).map((recipe, i) => (
              <RecipeCard key={recipe.id} recipe={recipe} index={i} />
            ))}
          </div>
        )}
      </section>

      <WasteReasonModal
        open={!!wasteItem}
        itemName={wasteItem?.name ?? ''}
        onClose={() => setWasteItem(null)}
        onSelect={(reason) => wasteItem && markAsWaste(wasteItem, reason)}
      />

      <Modal
        open={!!expiryModal}
        onClose={() => setExpiryModal(null)}
        title="优先处理"
        footer={
          <div className="flex flex-col gap-2">
            <Button
              fullWidth
              onClick={() => {
                setExpiryModal(null)
                navigate('/recipes')
              }}
            >
              查看推荐菜谱
            </Button>
            <Button
              fullWidth
              variant="danger"
              onClick={() => {
                if (expiryModal) setWasteItem(expiryModal)
                setExpiryModal(null)
              }}
            >
              标记扔掉
            </Button>
          </div>
        }
      >
        <p className="text-sm text-gray-600">
          <span className="font-medium text-gray-900">{expiryModal?.name}</span>{' '}
          即将过期，建议优先烹饪消耗或及时清理。
        </p>
      </Modal>
    </div>
  )
}
