import { useCallback, useEffect, useState } from 'react'
import type { SmartAppliance } from '../types/cooking'

/** Mock smart-appliance hub — parallel timer state for kitchen devices. */
export function useSmartAppliance(initialAppliances: SmartAppliance[]) {
  const [appliances, setAppliances] = useState(initialAppliances)

  useEffect(() => {
    const id = window.setInterval(() => {
      setAppliances((prev) =>
        prev.map((device) => {
          if (device.status !== 'running' || device.remainingSeconds <= 0) {
            return device.remainingSeconds <= 0 && device.status === 'running'
              ? { ...device, remainingSeconds: 0, status: 'done' as const }
              : device
          }
          const next = device.remainingSeconds - 1
          return {
            ...device,
            remainingSeconds: next,
            status: next <= 0 ? ('done' as const) : device.status,
          }
        }),
      )
    }, 1000)

    return () => window.clearInterval(id)
  }, [])

  const sendCommand = useCallback((deviceId: string, command: string) => {
    setAppliances((prev) =>
      prev.map((device) => {
        if (device.id !== deviceId) return device
        if (command === 'stop') {
          return { ...device, status: 'done', remainingSeconds: 0 }
        }
        if (command === 'extend-5') {
          return {
            ...device,
            remainingSeconds: device.remainingSeconds + 300,
            status: 'running',
          }
        }
        return device
      }),
    )
  }, [])

  return { appliances, sendCommand }
}
