import { useCallback, useEffect, useRef, useState } from 'react'

interface UseStepTimerOptions {
  durationSeconds: number
  autoStart?: boolean
  onComplete?: () => void
}

/** Auto-instantiated inline countdown for the active cooking step. */
export function useStepTimer({
  durationSeconds,
  autoStart = true,
  onComplete,
}: UseStepTimerOptions) {
  const [remaining, setRemaining] = useState(durationSeconds)
  const [running, setRunning] = useState(autoStart && durationSeconds > 0)
  const totalRef = useRef(durationSeconds)
  const onCompleteRef = useRef(onComplete)

  onCompleteRef.current = onComplete

  useEffect(() => {
    totalRef.current = durationSeconds
    setRemaining(durationSeconds)
    setRunning(autoStart && durationSeconds > 0)
  }, [durationSeconds, autoStart])

  useEffect(() => {
    if (!running || remaining <= 0) return

    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false)
          onCompleteRef.current?.()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => window.clearInterval(id)
  }, [running, remaining])

  const progress = totalRef.current > 0 ? remaining / totalRef.current : 0

  const reset = useCallback(() => {
    setRemaining(totalRef.current)
    setRunning(totalRef.current > 0)
  }, [])

  return { remaining, progress, running, reset }
}
