import { useState } from 'react'
import { ChevronRight, Leaf, Users } from 'lucide-react'
import { useApp } from '../context/AppContext'
import type { CoreNeed, TastePreference } from '../types'
import { CORE_NEED_LABELS, TASTE_LABELS } from '../types'
import Button from '../components/ui/Button'

const tasteOptions: TastePreference[] = ['light', 'spicy', 'sweet', 'savory']
const needOptions: CoreNeed[] = ['save_money', 'nutrition', 'quick_meal', 'variety']

export default function OnboardingPage() {
  const { completeOnboarding } = useApp()
  const [step, setStep] = useState(0)
  const [householdSize, setHouseholdSize] = useState(2)
  const [tastePreferences, setTastePreferences] = useState<TastePreference[]>([])
  const [coreNeeds, setCoreNeeds] = useState<CoreNeed[]>([])

  function toggleTaste(t: TastePreference) {
    setTastePreferences((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t],
    )
  }

  function toggleNeed(n: CoreNeed) {
    setCoreNeeds((prev) =>
      prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n],
    )
  }

  function handleFinish() {
    completeOnboarding({ householdSize, tastePreferences, coreNeeds })
  }

  return (
    <div className="flex min-h-full flex-col bg-gradient-to-b from-fresh-50 to-white">
      <div className="page-container flex min-h-full flex-1 flex-col pt-8 pb-8">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-fresh-600 shadow-float">
            <Leaf className="text-white" size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Fresh Pal</h1>
          <p className="mt-2 text-sm text-gray-500">Smart household food management</p>
        </div>

        <div className="mb-6 flex justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={[
                'h-1.5 rounded-full transition-all',
                i === step ? 'w-8 bg-fresh-500' : 'w-4 bg-gray-200',
              ].join(' ')}
            />
          ))}
        </div>

        {step === 0 && (
          <div className="animate-fade-up flex flex-1 flex-col">
            <h2 className="mb-2 text-lg font-semibold">Household size</h2>
            <p className="mb-6 text-sm text-gray-500">Helps us estimate the right grocery amounts</p>
            <div className="flex items-center justify-center gap-6">
              <button
                type="button"
                onClick={() => setHouseholdSize(Math.max(1, householdSize - 1))}
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-fresh-200 text-xl font-bold text-fresh-600"
              >
                −
              </button>
              <div className="text-center">
                <span className="text-5xl font-bold text-fresh-600">{householdSize}</span>
                <p className="mt-1 text-sm text-gray-400">people</p>
              </div>
              <button
                type="button"
                onClick={() => setHouseholdSize(Math.min(8, householdSize + 1))}
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-fresh-200 text-xl font-bold text-fresh-600"
              >
                +
              </button>
            </div>
            <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-400">
              <Users size={16} />
              <span>Household of {householdSize}</span>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="animate-fade-up flex flex-1 flex-col">
            <h2 className="mb-2 text-lg font-semibold">Taste preferences</h2>
            <p className="mb-6 text-sm text-gray-500">Select all that apply — AI uses these for recipe picks</p>
            <div className="grid grid-cols-2 gap-3">
              {tasteOptions.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => toggleTaste(t)}
                  className={[
                    'rounded-2xl border-2 px-4 py-4 text-sm font-medium transition-colors',
                    tastePreferences.includes(t)
                      ? 'border-fresh-500 bg-fresh-50 text-fresh-700'
                      : 'border-gray-200 bg-white text-gray-600',
                  ].join(' ')}
                >
                  {TASTE_LABELS[t]}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-up flex flex-1 flex-col">
            <h2 className="mb-2 text-lg font-semibold">What matters most?</h2>
            <p className="mb-6 text-sm text-gray-500">What do you want Fresh Pal to help you with?</p>
            <div className="flex flex-col gap-3">
              {needOptions.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => toggleNeed(n)}
                  className={[
                    'flex items-center justify-between rounded-2xl border-2 px-4 py-4 text-left text-sm font-medium transition-colors',
                    coreNeeds.includes(n)
                      ? 'border-fresh-500 bg-fresh-50 text-fresh-700'
                      : 'border-gray-200 bg-white text-gray-600',
                  ].join(' ')}
                >
                  {CORE_NEED_LABELS[n]}
                  {coreNeeds.includes(n) && (
                    <span className="text-fresh-500">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto pt-6">
          {step < 2 ? (
            <Button
              fullWidth
              size="lg"
              onClick={() => setStep(step + 1)}
              disabled={step === 1 && tastePreferences.length === 0}
            >
              Next
              <ChevronRight size={18} />
            </Button>
          ) : (
            <Button
              fullWidth
              size="lg"
              onClick={handleFinish}
              disabled={coreNeeds.length === 0}
            >
              Get started
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
