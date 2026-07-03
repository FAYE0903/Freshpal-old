import { Link } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { useApp } from '../context/AppContext'
import ShoppingListItem from '../components/shopping/ShoppingListItem'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

export default function ShoppingListPage() {
  const { shoppingList, checkShoppingItem } = useApp()
  const unchecked = shoppingList.filter((i) => !i.checked)
  const checked = shoppingList.filter((i) => i.checked)
  const progress =
    shoppingList.length > 0
      ? Math.round((checked.length / shoppingList.length) * 100)
      : 0

  return (
    <div className="page-container">
      <header className="mb-6">
        <div className="flex items-center gap-2">
          <ShoppingCart className="text-fresh-600" size={24} />
          <h1 className="text-xl font-bold text-gray-900">Shopping list</h1>
        </div>
        <p className="mt-1 text-sm text-gray-500">At the store — check off each item as you buy it</p>
      </header>

      {shoppingList.length > 0 && (
        <Card className="mb-6">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-gray-500">Shopping progress</span>
            <span className="font-semibold text-fresh-600">{progress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-fresh-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-gray-400">
            {checked.length} of {shoppingList.length} done
          </p>
        </Card>
      )}

      {shoppingList.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-sm text-gray-500">No shopping list yet</p>
          <p className="mt-1 text-xs text-gray-400">Pick a recipe to auto-generate missing ingredients</p>
          <Link to="/recipes" className="mt-4 inline-block">
            <Button>Browse recipes</Button>
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {unchecked.length > 0 && (
            <section>
              <h2 className="mb-3 text-xs font-medium uppercase tracking-wide text-gray-400">
                To buy ({unchecked.length})
              </h2>
              <div className="flex flex-col gap-2">
                {unchecked.map((item) => (
                  <ShoppingListItem
                    key={item.id}
                    item={item}
                    onToggle={checkShoppingItem}
                  />
                ))}
              </div>
            </section>
          )}
          {checked.length > 0 && (
            <section>
              <h2 className="mb-3 text-xs font-medium uppercase tracking-wide text-gray-400">
                Purchased ({checked.length})
              </h2>
              <div className="flex flex-col gap-2">
                {checked.map((item) => (
                  <ShoppingListItem
                    key={item.id}
                    item={item}
                    onToggle={checkShoppingItem}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  )
}
