import { Link } from 'react-router-dom'
import { ChefHat, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'
import RecipeCard from '../components/recipes/RecipeCard'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

export default function RecipesPage() {
  const { recommendedRecipes, inventory } = useApp()

  return (
    <div className="page-container">
      <header className="mb-6">
        <div className="flex items-center gap-2">
          <ChefHat className="text-fresh-600" size={24} />
          <h1 className="text-xl font-bold text-gray-900">智能菜谱</h1>
        </div>
        <p className="mt-1 text-sm text-gray-500">
          根据库存 + 口味偏好，推荐 {recommendedRecipes.length} 道低采购菜谱
        </p>
      </header>

      {inventory.length === 0 ? (
        <Card className="text-center">
          <Sparkles className="mx-auto mb-3 text-fresh-400" size={32} />
          <p className="text-sm text-gray-500">需要先录入冰箱库存才能推荐菜谱</p>
          <Link to="/scan" className="mt-4 inline-block">
            <Button>去扫描冰箱</Button>
          </Link>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {recommendedRecipes.map((recipe, i) => (
            <RecipeCard key={recipe.id} recipe={recipe} index={i} />
          ))}
        </div>
      )}
    </div>
  )
}
