import { ChevronLeft, ChevronRight } from 'lucide-react'
import StepTimerBar from './StepTimerBar'

interface CookingStepPanelProps {
  stepIndex: number
  totalSteps: number
  instruction: string
  timerRemaining: number
  timerProgress: number
  hasTimer: boolean
  onPrevious: () => void
  onNext: () => void
  canGoPrevious: boolean
  isLastStep: boolean
}

/** Glanceable active step panel — Display/Headline typography, 24dp tap targets. */
export default function CookingStepPanel({
  stepIndex,
  totalSteps,
  instruction,
  timerRemaining,
  timerProgress,
  hasTimer,
  onPrevious,
  onNext,
  canGoPrevious,
  isLastStep,
}: CookingStepPanelProps) {
  return (
    <section className="cooking-step-panel" aria-label={`Cooking step ${stepIndex + 1} of ${totalSteps}`}>
      <div className="cooking-step-panel__progress-header">
        <span className="md-label-large text-cooking-on-surface-variant">
          Step {stepIndex + 1} of {totalSteps}
        </span>
        <div
          className="cooking-overall-progress"
          role="progressbar"
          aria-valuenow={stepIndex + 1}
          aria-valuemin={1}
          aria-valuemax={totalSteps}
          aria-label="Overall recipe progress"
        >
          <div
            className="cooking-overall-progress__fill"
            style={{ width: `${((stepIndex + 1) / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      <p className="cooking-display-medium cooking-step-panel__instruction">{instruction}</p>

      {hasTimer && (
        <StepTimerBar
          remaining={timerRemaining}
          progress={timerProgress}
          label="Auto timer running"
        />
      )}

      <div className="cooking-step-panel__nav">
        <button
          type="button"
          className="cooking-nav-button"
          onClick={onPrevious}
          disabled={!canGoPrevious}
          aria-label="Previous step"
        >
          <ChevronLeft size={28} aria-hidden />
          <span className="md-label-large">Back</span>
        </button>
        <button
          type="button"
          className="cooking-nav-button cooking-nav-button--primary"
          onClick={onNext}
          aria-label={isLastStep ? 'Finish cooking' : 'Next step'}
        >
          <span className="md-label-large">{isLastStep ? 'Finish' : 'Next Step'}</span>
          <ChevronRight size={28} aria-hidden />
        </button>
      </div>
    </section>
  )
}
