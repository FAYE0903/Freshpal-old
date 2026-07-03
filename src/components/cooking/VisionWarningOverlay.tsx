import { AlertTriangle } from 'lucide-react'

interface VisionWarningOverlayProps {
  visible: boolean
  message: string
  onDismiss: () => void
}

/** High-contrast AI vision error flash overlay. */
export default function VisionWarningOverlay({ visible, message, onDismiss }: VisionWarningOverlayProps) {
  if (!visible) return null

  return (
    <div
      className="cooking-vision-warning"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="vision-warning-title"
      aria-describedby="vision-warning-body"
    >
      <div className="cooking-vision-warning__pulse" aria-hidden />
      <div className="cooking-vision-warning__content">
        <AlertTriangle size={48} strokeWidth={2.5} aria-hidden />
        <h2 id="vision-warning-title" className="cooking-headline-large">
          AI Vision Alert
        </h2>
        <p id="vision-warning-body" className="cooking-display-medium">
          {message}
        </p>
        <button
          type="button"
          className="cooking-vision-warning__dismiss md-label-large"
          onClick={onDismiss}
        >
          Acknowledge
        </button>
      </div>
    </div>
  )
}
