import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import ApplianceWidgetGrid from '../components/cooking/ApplianceWidgetGrid'
import CameraViewfinder from '../components/cooking/CameraViewfinder'
import CookingStepPanel from '../components/cooking/CookingStepPanel'
import VisionWarningOverlay from '../components/cooking/VisionWarningOverlay'
import VoiceCompanionBar from '../components/cooking/VoiceCompanionBar'
import { getCookingSession } from '../data/cookingSessions'
import { useSmartAppliance } from '../hooks/useSmartAppliance'
import { useStepTimer } from '../hooks/useStepTimer'

const VISION_WARNING_MESSAGE = 'Warning: Heat too high, turn down immediately!'

/** Phase 5 — full-screen immersive Cooking Mode. */
export default function CookingModePage() {
  const { recipeId = 'r-beef-broccoli' } = useParams<{ recipeId: string }>()
  const navigate = useNavigate()
  const session = useMemo(() => getCookingSession(recipeId), [recipeId])
  const [applianceSeed] = useState(() => session.appliances)

  const [stepIndex, setStepIndex] = useState(0)
  const [visionWarningVisible, setVisionWarningVisible] = useState(false)
  const [visionTriggered, setVisionTriggered] = useState(false)
  const [companionSent, setCompanionSent] = useState(false)
  const [finished, setFinished] = useState(false)

  const currentStep = session.steps[stepIndex]
  const totalSteps = session.steps.length
  const hasTimer = currentStep.timerSeconds > 0

  const { appliances } = useSmartAppliance(applianceSeed)

  const { remaining, progress, reset } = useStepTimer({
    durationSeconds: currentStep.timerSeconds,
    autoStart: hasTimer,
  })

  useEffect(() => {
    reset()
    setVisionTriggered(false)
    setVisionWarningVisible(false)
  }, [stepIndex, reset])

  useEffect(() => {
    if (!currentStep.triggerVisionWarning || visionTriggered || !hasTimer) return

    const triggerAtMs = Math.min(4000, currentStep.timerSeconds * 1000 * 0.25)
    const id = window.setTimeout(() => {
      setVisionWarningVisible(true)
      setVisionTriggered(true)
    }, triggerAtMs)

    return () => window.clearTimeout(id)
  }, [currentStep, visionTriggered, hasTimer, stepIndex])

  const goNext = useCallback(() => {
    if (stepIndex >= totalSteps - 1) {
      setFinished(true)
      return
    }
    setStepIndex((i) => i + 1)
  }, [stepIndex, totalSteps])

  const goPrevious = useCallback(() => {
    setStepIndex((i) => Math.max(0, i - 1))
  }, [])

  function handleCompanionCall() {
    setCompanionSent(true)
  }

  if (finished) {
    return (
      <div className="app-stage">
        <div className="cooking-mode cooking-mode--finished">
          <div className="cooking-finish-screen">
            <CheckCircle2 size={64} className="text-cooking-primary" aria-hidden />
            <h1 className="cooking-headline-large">Cooking Complete!</h1>
            <p className="cooking-display-medium text-cooking-on-surface-variant">
              {session.recipeName} is ready to serve.
            </p>
            <button
              type="button"
              className="cooking-nav-button cooking-nav-button--primary cooking-finish-screen__cta"
              onClick={() => navigate('/')}
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app-stage">
      <div className="cooking-mode">
        <header className="cooking-mode__header">
          <button
            type="button"
            className="cooking-mode__exit"
            onClick={() => navigate(-1)}
            aria-label="Exit cooking mode"
          >
            <ArrowLeft size={24} aria-hidden />
          </button>
          <div className="cooking-mode__title-block">
            <span className="md-label-medium text-cooking-on-surface-variant">Cooking Mode</span>
            <h1 className="md-title-small text-cooking-on-surface">{session.recipeName}</h1>
          </div>
        </header>

        <main className="cooking-mode__scroll">
          <CookingStepPanel
            stepIndex={stepIndex}
            totalSteps={totalSteps}
            instruction={currentStep.text}
            timerRemaining={remaining}
            timerProgress={progress}
            hasTimer={hasTimer}
            onPrevious={goPrevious}
            onNext={goNext}
            canGoPrevious={stepIndex > 0}
            isLastStep={stepIndex >= totalSteps - 1}
          />

          <CameraViewfinder />

          <ApplianceWidgetGrid appliances={appliances} />

          <VoiceCompanionBar onCompanionCall={handleCompanionCall} companionSent={companionSent} />
        </main>

        <VisionWarningOverlay
          visible={visionWarningVisible}
          message={VISION_WARNING_MESSAGE}
          onDismiss={() => setVisionWarningVisible(false)}
        />
      </div>
    </div>
  )
}
