import { useEffect, useState } from 'react'
import { Signal, Wifi, BatteryFull } from 'lucide-react'

export default function StatusBar() {
  const [time, setTime] = useState('')

  useEffect(() => {
    function tick() {
      setTime(
        new Date().toLocaleTimeString('en-AU', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }),
      )
    }
    tick()
    const id = setInterval(tick, 30_000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="status-bar shrink-0">
      <span className="text-[13px] font-semibold tabular-nums">{time}</span>
      <div className="flex items-center gap-1.5 text-gray-900">
        <Signal size={14} strokeWidth={2.5} />
        <Wifi size={14} strokeWidth={2.5} />
        <BatteryFull size={16} strokeWidth={2.5} />
      </div>
    </div>
  )
}
