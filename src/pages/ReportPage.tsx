import { useEffect } from 'react'
import { BarChart3, Leaf, Lightbulb, TrendingDown } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { WASTE_REASON_LABELS } from '../types'

export default function ReportPage() {
  const { weeklyReport, refreshReport, wasteRecords } = useApp()

  useEffect(() => {
    refreshReport()
  }, [refreshReport])

  const report = weeklyReport

  return (
    <div className="page-container">
      <header className="mb-6">
        <div className="flex items-center gap-2">
          <BarChart3 className="text-md-primary" size={24} />
          <h1 className="md-headline-small text-md-on-surface">AI meal report</h1>
        </div>
        <p className="mt-1 md-body-medium text-md-on-surface-variant">
          Generated every Sunday · insights and tips
        </p>
      </header>

      {!report ? (
        <div className="py-16 text-center">
          <button type="button" className="md-filled-button" onClick={refreshReport}>
            Generate this week&apos;s report
          </button>
        </div>
      ) : (
        <>
          <div className="md-surface-card mb-4 border border-[var(--md-sys-color-primary-container)] bg-md-primary-container/30 p-5">
            <div className="mb-3 flex items-center gap-2">
              <Leaf className="text-md-primary" size={20} />
              <span className="md-label-medium text-md-primary">This week&apos;s AI feedback</span>
            </div>
            <p className="md-body-medium leading-relaxed text-md-on-surface">{report.aiMessage}</p>
            {report.wasteReductionPercent > 0 && (
              <div className="mt-4 flex items-center gap-2 rounded-[var(--md-sys-shape-corner-large)] bg-[var(--md-sys-color-surface-container-lowest)] px-4 py-3">
                <TrendingDown className="text-md-primary" size={20} />
                <div>
                  <p className="text-lg font-bold text-md-primary">
                    -{report.wasteReductionPercent}%
                  </p>
                  <p className="md-body-small text-md-on-surface-variant">Food waste down</p>
                </div>
              </div>
            )}
          </div>

          <div className="mb-4 grid grid-cols-2 gap-3">
            <div className="md-surface-card p-4">
              <p className="md-body-small text-md-on-surface-variant">Meals cooked</p>
              <p className="text-2xl font-bold text-md-on-surface">{report.cookedItems.length}</p>
              <p className="md-body-small text-md-on-surface-variant">recipes</p>
            </div>
            <div className="md-surface-card p-4">
              <p className="md-body-small text-md-on-surface-variant">Discarded</p>
              <p className="text-2xl font-bold text-[var(--md-sys-color-error)]">
                {report.wastedItems.length}
              </p>
              <p className="md-body-small text-md-on-surface-variant">items</p>
            </div>
          </div>

          {report.cookedItems.length > 0 && (
            <div className="md-surface-card mb-4 p-5">
              <h2 className="mb-3 md-title-small text-md-on-surface">Used this week</h2>
              <div className="flex flex-wrap gap-2">
                {report.cookedItems.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-md-primary-container px-3 py-1 md-label-medium text-md-on-primary-container"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {report.wastedItems.length > 0 && (
            <div className="md-surface-card mb-4 p-5">
              <h2 className="mb-3 md-title-small text-md-on-surface">Discarded this week</h2>
              <ul className="flex flex-col gap-2">
                {report.wastedItems.map((w) => (
                  <li key={w.id} className="flex items-center justify-between md-body-medium">
                    <span className="text-md-on-surface">
                      {w.itemName} {w.quantity}
                      {w.unit}
                    </span>
                    <span className="rounded-full bg-[var(--md-sys-color-error-container)] px-2 py-0.5 md-label-medium text-[var(--md-sys-color-on-error-container)]">
                      {WASTE_REASON_LABELS[w.reason]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="md-surface-card mb-4 p-5">
            <div className="mb-3 flex items-center gap-2">
              <Lightbulb className="text-md-on-surface-variant" size={18} />
              <h2 className="md-title-small text-md-on-surface">Suggestions</h2>
            </div>
            <ul className="flex flex-col gap-2">
              {report.suggestions.map((s, i) => (
                <li key={i} className="flex gap-2 md-body-medium text-md-on-surface-variant">
                  <span className="text-md-primary">·</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-center md-body-small text-md-on-surface-variant">
            {report.weekStart} ~ {report.weekEnd}
          </p>

          {wasteRecords.length === 0 && (
            <div className="md-surface-card mt-4 p-4 text-center">
              <p className="md-body-small text-md-on-surface-variant">
                Use &quot;Mark as waste&quot; on the Inventory page to track waste — reports will be
                more accurate
              </p>
            </div>
          )}
        </>
      )}
    </div>
  )
}
