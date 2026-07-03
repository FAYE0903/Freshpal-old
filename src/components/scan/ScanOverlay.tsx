import { Loader2, ScanLine } from 'lucide-react'

interface ScanOverlayProps {
  phase: 'idle' | 'scanning' | 'processing'
}

export default function ScanOverlay({ phase }: ScanOverlayProps) {
  if (phase === 'idle') return null

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm">
      {phase === 'scanning' && (
        <>
          <div className="relative h-48 w-48 rounded-2xl border-2 border-fresh-400">
            <div className="absolute inset-x-4 top-0 h-0.5 animate-scan-pulse bg-fresh-400 shadow-[0_0_12px_#4ade80]" />
            <ScanLine className="absolute bottom-4 left-1/2 -translate-x-1/2 text-fresh-400" size={32} />
          </div>
          <p className="mt-6 text-sm font-medium text-white">Aim at the inside of your fridge...</p>
        </>
      )}
      {phase === 'processing' && (
        <>
          <Loader2 className="animate-spin text-fresh-400" size={48} />
          <p className="mt-4 text-sm font-medium text-white">AI recognizing...</p>
          <p className="mt-1 text-xs text-white/60">Analyzing item names and quantities</p>
        </>
      )}
    </div>
  )
}
