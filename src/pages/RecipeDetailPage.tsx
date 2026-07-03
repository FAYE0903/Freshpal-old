import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Calendar, Clock, ShoppingCart } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { getMissingIngredients } from '../lib/mockAi'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Modal from '../components/ui/Modal'

export default function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { getRecipe, generateShoppingListFromRecipe, scheduleRecipe, inventory } = useApp()
  const [scheduleOpen, setScheduleOpen] = useState(false)
  const [scheduleDate, setScheduleDate] = useState(
    new Date().toISOString().split('T')[0],
  )
  const [scheduleNote, setScheduleNote] = useState('')
  const [scheduled, setScheduled] = useState(false)

  const recipe = id ? getRecipe(id) : undefined

  if (!recipe) {
    return (
      <div className="page-container text-center">
        <p className="text-gray-500">Recipe not found</p>
        <Button className="mt-4" onClick={() => navigate('/recipes')}>
          Back
        </Button>
      </div>
    )
  }

  const missing = getMissingIngredients(recipe)
  const hasAll = missing.length === 0

  function handleGenerateList() {
    generateShoppingListFromRecipe(recipe!.id)
    navigate('/shopping')
  }

  function handleSchedule() {
    scheduleRecipe(recipe!.id, scheduleDate, scheduleNote || undefined)
    setScheduled(true)
    setScheduleOpen(false)
  }

  return (
    <div className="page-container">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-4 flex items-center gap-2 text-sm text-gray-500"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      <div className="mb-6 text-center">
        <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-fresh-100 to-fresh-200 text-5xl">
          {recipe.imageEmoji}
        </div>
        <h1 className="text-xl font-bold text-gray-900">{recipe.name}</h1>
        <p className="mt-1 text-sm text-gray-500">{recipe.description}</p>
        <div className="mt-3 flex items-center justify-center gap-4 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <Clock size={14} />
            {recipe.cookTime} min
          </span>
          <span>{recipe.difficulty === 'easy' ? 'Easy' : 'Medium'}</span>
          {hasAll ? (
            <span className="text-fresh-600 font-medium">All ingredients ✓</span>
          ) : (
            <span className="text-warm-500">Missing {missing.length}</span>
          )}
        </div>
      </div>

      <Card className="mb-4">
        <h2 className="mb-3 text-sm font-semibold text-gray-900">Ingredients</h2>
        <ul className="flex flex-col gap-2">
          {recipe.ingredients.map((ing) => {
            const inStock = inventory.some(
              (i) => i.name.includes(ing.name) || ing.name.includes(i.name),
            )
            return (
              <li key={ing.name} className="flex items-center justify-between text-sm">
                <span className={inStock ? 'text-gray-800' : 'text-warm-500'}>
                  {ing.name}
                </span>
                <span className="text-gray-400">
                  {ing.quantity}{ing.unit}
                  {inStock ? ' ✓' : ' ✗'}
                </span>
              </li>
            )
          })}
        </ul>
      </Card>

      <Card className="mb-6">
        <h2 className="mb-3 text-sm font-semibold text-gray-900">Steps</h2>
        <ol className="flex flex-col gap-3">
          {recipe.steps.map((step, i) => (
            <li key={i} className="flex gap-3 text-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fresh-100 text-xs font-bold text-fresh-700">
                {i + 1}
              </span>
              <span className="text-gray-600">{step}</span>
            </li>
          ))}
        </ol>
      </Card>

      {scheduled && (
        <div className="mb-4 rounded-xl bg-fresh-50 px-4 py-3 text-sm text-fresh-700">
          Added to schedule for {new Date(scheduleDate).toLocaleDateString('en-US')} 🎉
        </div>
      )}

      <div className="flex flex-col gap-3">
        {!hasAll && (
          <Button fullWidth size="lg" onClick={handleGenerateList}>
            <ShoppingCart size={18} />
            Generate shopping list
          </Button>
        )}
        <Button
          fullWidth
          size="lg"
          variant="secondary"
          onClick={() => setScheduleOpen(true)}
        >
          <Calendar size={18} />
          Schedule meal
        </Button>
      </div>

      <Modal
        open={scheduleOpen}
        onClose={() => setScheduleOpen(false)}
        title="Schedule meal"
        footer={
          <Button fullWidth onClick={handleSchedule}>
            Confirm
          </Button>
        }
      >
        <div className="flex flex-col gap-4">
          <div>
            <label className="mb-1 block text-xs text-gray-500">Date</label>
            <input
              type="date"
              value={scheduleDate}
              onChange={(e) => setScheduleDate(e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-gray-500">Note (optional)</label>
            <input
              type="text"
              value={scheduleNote}
              onChange={(e) => setScheduleNote(e.target.value)}
              placeholder="e.g. Weekend lunch"
              className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm"
            />
          </div>
        </div>
      </Modal>
    </div>
  )
}
