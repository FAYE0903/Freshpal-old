import { Clock, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Recipe } from '../../types'
import Card from '../ui/Card'

interface RecipeCardProps {
  recipe: Recipe
  index?: number
}

export default function RecipeCard({ recipe, index = 0 }: RecipeCardProps) {
  return (
    <Link to={`/recipes/${recipe.id}`} className="block animate-fade-up" style={{ animationDelay: `${index * 80}ms` }}>
      <Card className="overflow-hidden">
        <div className="flex gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-fresh-100 to-fresh-200 text-3xl">
            {recipe.imageEmoji}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-gray-900">{recipe.name}</h3>
              {recipe.missingCount === 0 && (
                <span className="shrink-0 rounded-full bg-fresh-100 px-2 py-0.5 text-xs font-medium text-fresh-700">
                  Zero shopping
                </span>
              )}
            </div>
            <p className="mt-1 line-clamp-2 text-xs text-gray-500">{recipe.description}</p>
            <div className="mt-2 flex items-center gap-3 text-xs text-gray-400">
              <span className="flex items-center gap-1">
                <Clock size={12} />
                {recipe.cookTime} min
              </span>
              {recipe.missingCount > 0 ? (
                <span className="text-warm-500">Missing {recipe.missingCount} items</span>
              ) : (
                <span className="flex items-center gap-1 text-fresh-600">
                  <Sparkles size={12} />
                  All ingredients
                </span>
              )}
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {recipe.tags.map((tag) => (
                <span key={tag} className="rounded-md bg-gray-50 px-1.5 py-0.5 text-[10px] text-gray-500">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
