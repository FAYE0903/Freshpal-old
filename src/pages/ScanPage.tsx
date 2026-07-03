import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Camera, Check, Minus, Plus } from 'lucide-react'
import { simulateFridgeScan } from '../lib/mockAi'
import { useApp } from '../context/AppContext'
import type { InventoryItem } from '../types'
import { CATEGORY_EMOJI } from '../types'
import ScanOverlay from '../components/scan/ScanOverlay'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

type Phase = 'ready' | 'scanning' | 'processing' | 'results'

export default function ScanPage() {
  const navigate = useNavigate()
  const { mergeScanResults } = useApp()
  const fileRef = useRef<HTMLInputElement>(null)
  const [phase, setPhase] = useState<Phase>('ready')
  const [results, setResults] = useState<InventoryItem[]>([])
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  async function startScan() {
    fileRef.current?.click()
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    setPhase('scanning')

    await new Promise((r) => setTimeout(r, 800))
    setPhase('processing')

    const items = await simulateFridgeScan()
    setResults(items)
    setPhase('results')
  }

  function updateResult(id: string, updates: Partial<InventoryItem>) {
    setResults((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item)),
    )
  }

  function handleSave() {
    mergeScanResults(results)
    navigate('/inventory')
  }

  return (
    <div className="page-container">
      <div className="mb-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-semibold">Scan fridge</h1>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFileChange}
      />

      {phase !== 'results' ? (
        <div className="relative overflow-hidden rounded-2xl bg-gray-900 aspect-[3/4]">
          {previewUrl ? (
            <img src={previewUrl} alt="Fridge preview" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full flex-col items-center justify-center text-white/60">
              <Camera size={48} className="mb-4" />
              <p className="text-sm">Tap below to photograph the inside of your fridge</p>
            </div>
          )}
          <ScanOverlay phase={phase === 'ready' ? 'idle' : phase === 'scanning' ? 'scanning' : 'processing'} />
        </div>
      ) : (
        <div className="animate-fade-up">
          <div className="mb-4 flex items-center gap-2 rounded-xl bg-fresh-50 px-4 py-3">
            <Check className="text-fresh-600" size={20} />
            <p className="text-sm text-fresh-700">
              Done! Found {results.length} items — adjust manually if needed
            </p>
          </div>
          <div className="flex max-h-[50vh] flex-col gap-2 overflow-y-auto">
            {results.map((item) => (
              <Card key={item.id} padding="sm">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{CATEGORY_EMOJI[item.category] ?? '📦'}</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="flex items-center gap-1 rounded-lg bg-gray-50 px-1">
                        <button
                          type="button"
                          onClick={() =>
                            updateResult(item.id, { quantity: Math.max(1, item.quantity - 1) })
                          }
                          className="rounded p-0.5 text-gray-400"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-xs font-medium">
                          {item.quantity}{item.unit}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateResult(item.id, { quantity: item.quantity + 1 })
                          }
                          className="rounded p-0.5 text-gray-400"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <input
                        type="date"
                        value={item.expiryDate}
                        onChange={(e) => updateResult(item.id, { expiryDate: e.target.value })}
                        className="rounded border border-gray-200 px-1.5 py-0.5 text-xs"
                      />
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6">
        {phase === 'results' ? (
          <Button fullWidth size="lg" onClick={handleSave}>
            Save to inventory
          </Button>
        ) : (
          <Button
            fullWidth
            size="lg"
            onClick={startScan}
            disabled={phase === 'scanning' || phase === 'processing'}
          >
            <Camera size={20} />
            {phase === 'ready' ? 'Take photo' : 'Recognizing...'}
          </Button>
        )}
      </div>
    </div>
  )
}
