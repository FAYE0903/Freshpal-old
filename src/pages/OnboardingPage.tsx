import { useState } from 'react'
import { ChevronRight, Leaf, Users } from 'lucide-react'
import { useApp } from '../context/AppContext'
import type { CoreNeed, TastePreference } from '../types'
import { CORE_NEED_LABELS, TASTE_LABELS } from '../types'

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
    <div className="flex min-h-dvh flex-col bg-[var(--md-sys-color-surface)]">
      <div className="page-container flex min-h-dvh flex-1 flex-col pt-8 pb-8">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-md-primary-container shadow-float">
            <Leaf className="text-md-on-primary-container" size={32} />
          </div>
          <h1 className="md-headline-small text-md-on-surface">Fresh Pal</h1>
          <p className="mt-2 md-body-medium text-md-on-surface-variant">
            Smart household food management
          </p>
        </div>

        <div className="mb-6 flex justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={[
                'h-1.5 rounded-full transition-all',
                i === step
                  ? 'w-8 bg-[var(--md-sys-color-primary)]'
                  : 'w-4 bg-[var(--md-sys-color-outline-variant)]',
              ].join(' ')}
            />
          ))}
        </div>

        {step === 0 && (
          <div className="animate-fade-up flex flex-1 flex-col">
            <h2 className="mb-2 md-title-small text-md-on-surface">Household size</h2>
            <p className="mb-6 md-body-medium text-md-on-surface-variant">
              Helps us estimate the right grocery amounts
            </p>
            <div className="flex items-center justify-center gap-6">
              <button
                type="button"
                onClick={() => setHouseholdSize(Math.max(1, householdSize - 1))}
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--md-sys-color-outline-variant)] text-xl font-bold text-md-primary"
              >
                −
              </button>
              <div className="text-center">
                <span className="text-5xl font-bold text-md-primary">{householdSize}</span>
                <p className="mt-1 md-body-small text-md-on-surface-variant">people</p>
              </div>
              <button
                type="button"
                onClick={() => setHouseholdSize(Math.min(8, householdSize + 1))}
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--md-sys-color-outline-variant)] text-xl font-bold text-md-primary"
              >
                +
              </button>
            </div>
            <div className="mt-8 flex items-center justify-center gap-2 md-body-small text-md-on-surface-variant">
              <Users size={16} />
              <span>Household of {householdSize}</span>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="animate-fade-up flex flex-1 flex-col">
            <h2 className="mb-2 md-title-small text-md-on-surface">Taste preferences</h2>
            <p className="mb-6 md-body-medium text-md-on-surface-variant">
              Select all that apply — AI uses these for recipe picks
            </p>
            <div className="grid grid-cols-2 gap-3">
              {tasteOptions.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => toggleTaste(t)}
                  className={[
                    'rounded-[var(--md-sys-shape-corner-large)] border-2 px-4 py-4 md-label-large transition-colors',
                    tastePreferences.includes(t)
                      ? 'border-[var(--md-sys-color-primary)] bg-md-primary-container text-md-on-primary-container'
                      : 'border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] text-md-on-surface-variant',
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
            <h2 className="mb-2 md-title-small text-md-on-surface">What matters most?</h2>
            <p className="mb-6 md-body-medium text-md-on-surface-variant">
              What do you want Fresh Pal to help you with?
            </p>
            <div className="flex flex-col gap-3">
              {needOptions.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => toggleNeed(n)}
                  className={[
                    'flex items-center justify-between rounded-[var(--md-sys-shape-corner-large)] border-2 px-4 py-4 text-left md-label-large transition-colors',
                    coreNeeds.includes(n)
                      ? 'border-[var(--md-sys-color-primary)] bg-md-primary-container text-md-on-primary-container'
                      : 'border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] text-md-on-surface-variant',
                  ].join(' ')}
                >
                  {CORE_NEED_LABELS[n]}
                  {coreNeeds.includes(n) && <span>✓</span>}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto pt-6">
          {step < 2 ? (
            <button
              type="button"
              className="md-filled-button md-filled-button--large w-full"
              onClick={() => setStep(step + 1)}
              disabled={step === 1 && tastePreferences.length === 0}
            >
              Next
              <ChevronRight size={18} />
            </button>
          ) : (
            <button
              type="button"
              className="md-filled-button md-filled-button--large w-full"
              onClick={handleFinish}
              disabled={coreNeeds.length === 0}
            >
              Get started
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
