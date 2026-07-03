import { Camera, ScanLine } from 'lucide-react'

/** AI vision camera viewfinder placeholder for Phase 5. */
export default function CameraViewfinder() {
  return (
    <div className="cooking-viewfinder" aria-label="AI vision camera viewfinder">
      <div className="cooking-viewfinder__feed">
        <div className="cooking-viewfinder__grid" aria-hidden />
        <ScanLine className="cooking-viewfinder__scan" size={28} aria-hidden />
        <p className="cooking-viewfinder__hint md-body-medium">AI Vision · Monitoring heat &amp; timing</p>
      </div>
      <div className="cooking-viewfinder__badge">
        <Camera size={16} aria-hidden />
        <span className="md-label-medium">LIVE</span>
      </div>
    </div>
  )
}
