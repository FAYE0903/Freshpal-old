import { useEffect } from 'react'
import { BarChart3, Leaf, Lightbulb, TrendingDown } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { WASTE_REASON_LABELS } from '../types'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

export default function ReportPage() {
  const { weeklyReport, refreshReport, wasteRecords } = useApp()

  useEffect(() => {
    if (!weeklyReport) {
      refreshReport()
    }
  }, [weeklyReport, refreshReport])

  const report = weeklyReport

  return (
    <div className="page-container">
      <header className="mb-6">
        <div className="flex items-center gap-2">
          <BarChart3 className="text-fresh-600" size={24} />
          <h1 className="text-xl font-bold text-gray-900">AI meal report</h1>
        </div>
        <p className="mt-1 text-sm text-gray-500">Generated every Sunday · insights and tips</p>
      </header>

      {!report ? (
        <div className="py-16 text-center">
          <Button onClick={refreshReport}>Generate this week&apos;s report</Button>
        </div>
      ) : (
        <>
          <Card className="mb-4 border border-fresh-200 bg-gradient-to-br from-fresh-50 to-white">
            <div className="mb-3 flex items-center gap-2">
              <Leaf className="text-fresh-600" size={20} />
              <span className="text-xs font-medium text-fresh-600">This week&apos;s AI feedback</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-700">{report.aiMessage}</p>
            {report.wasteReductionPercent > 0 && (
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-white px-4 py-3">
                <TrendingDown className="text-fresh-500" size={20} />
                <div>
                  <p className="text-lg font-bold text-fresh-700">
                    -{report.wasteReductionPercent}%
                  </p>
                  <p className="text-xs text-gray-400">Food waste down</p>
                </div>
              </div>
            )}
          </Card>

          <div className="mb-4 grid grid-cols-2 gap-3">
            <Card padding="sm">
              <p className="text-xs text-gray-400">Meals cooked</p>
              <p className="text-2xl font-bold text-gray-900">{report.cookedItems.length}</p>
              <p className="text-xs text-gray-400">recipes</p>
            </Card>
            <Card padding="sm">
              <p className="text-xs text-gray-400">Discarded</p>
              <p className="text-2xl font-bold text-warm-500">{report.wastedItems.length}</p>
              <p className="text-xs text-gray-400">items</p>
            </Card>
          </div>

          {report.cookedItems.length > 0 && (
            <Card className="mb-4">
              <h2 className="mb-3 text-sm font-semibold">Used this week</h2>
              <div className="flex flex-wrap gap-2">
                {report.cookedItems.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-fresh-50 px-3 py-1 text-xs text-fresh-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Card>
          )}

          {report.wastedItems.length > 0 && (
            <Card className="mb-4">
              <h2 className="mb-3 text-sm font-semibold">Discarded this week</h2>
              <ul className="flex flex-col gap-2">
                {report.wastedItems.map((w) => (
                  <li
                    key={w.id}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-gray-800">
                      {w.itemName} {w.quantity}{w.unit}
                    </span>
                    <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs text-red-500">
                      {WASTE_REASON_LABELS[w.reason]}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          <Card className="mb-4">
            <div className="mb-3 flex items-center gap-2">
              <Lightbulb className="text-warm-400" size={18} />
              <h2 className="text-sm font-semibold">Suggestions</h2>
            </div>
            <ul className="flex flex-col gap-2">
              {report.suggestions.map((s, i) => (
                <li key={i} className="flex gap-2 text-sm text-gray-600">
                  <span className="text-fresh-400">•</span>
                  {s}
                </li>
              ))}
            </ul>
          </Card>

          <p className="text-center text-xs text-gray-300">
            {report.weekStart} ~ {report.weekEnd}
          </p>

          {wasteRecords.length === 0 && (
            <Card className="mt-4 text-center">
              <p className="text-xs text-gray-400">
                Use &quot;Mark as waste&quot; on the Inventory page to track waste — reports will be more accurate
              </p>
            </Card>
          )}
        </>
      )}
    </div>
  )
}
