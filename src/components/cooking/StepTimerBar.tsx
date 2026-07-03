interface StepTimerBarProps {
  remaining: number
  progress: number
  label?: string
}

/** M3 LinearProgressIndicator-style inline step countdown. */
export default function StepTimerBar({ remaining, progress, label = 'Step timer' }: StepTimerBarProps) {
  const mins = Math.floor(remaining / 60)
  const secs = remaining % 60
  const display = `${mins}:${secs.toString().padStart(2, '0')}`

  return (
    <div className="cooking-step-timer" role="timer" aria-live="polite" aria-label={`${label}: ${display} remaining`}>
      <div className="cooking-step-timer__header">
        <span className="md-label-large text-cooking-on-surface">{label}</span>
        <span className="cooking-display-medium text-cooking-primary">{display}</span>
      </div>
      <div
        className="cooking-linear-progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      >
        <div
          className="cooking-linear-progress__bar"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </div>
  )
}
